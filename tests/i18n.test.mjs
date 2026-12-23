import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const spanish = readFileSync("out/index.html", "utf8");
const english = readFileSync("out/en.html", "utf8");
const redirect = [...spanish.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)]
  .map(match => match[1])
  .find(script => script.includes("navigator.languages") && script.includes("location.replace"));

assert.ok(redirect, "The Spanish entry must include the browser locale detector");

function detect(languages, language = "", pathname = "/", search = "", hash = "") {
  const destinations = [];
  vm.runInNewContext(redirect, {
    navigator: { languages, language },
    location: { pathname, search, hash, replace: url => destinations.push(url) },
  });
  return destinations;
}

test("regional English preferences redirect and keep query/hash", () => {
  for (const locale of ["en", "en-US", "en-GB", "en-CA"]) {
    assert.deepEqual(detect([locale], "", "/", "?ref=portfolio", "#proyectos"), ["/en?ref=portfolio#proyectos"]);
  }
});
test("Spanish and unsupported preferences retain the original page", () => {
  for (const locale of ["es", "es-PE", "es-ES", "fr-FR", "pt-BR", ""]) {
    assert.deepEqual(detect([locale]), []);
  }
});
test("browser preference order and navigator.language fallback", () => {
  assert.deepEqual(detect(["fr-FR", "en-CA", "es-PE"]), ["/en"]);
  assert.deepEqual(detect(["es-PE", "en-US"]), []);
  assert.deepEqual(detect([], "en-US"), ["/en"]);
  assert.deepEqual(detect(undefined, "es-PE"), []);
});
test("explicit URLs are not redirected", () => {
  assert.deepEqual(detect(["en-US"], "", "/en"), []);
  assert.deepEqual(detect(["en-US"], "", "/missing"), []);
  assert.ok(!/<script[^>]*>\(\(\) => \{\s*const resolveLocale/.test(english));
});
test("both versions include complete static content and locale-aware SEO", () => {
  for (const [html, lang, heading, projects, contact, description] of [
    [spanish, "es", "Experiencia Profesional", "Ver proyectos", "Enviar Mensaje", "Portfolio de Bryan Vidal"],
    [english, "en", "Professional Experience", "View projects", "Send message", "Bryan Vidal"],
  ]) {
    assert.ok(html.includes(`<html lang="${lang}"`));
    assert.ok(html.includes(heading));
    assert.ok(html.includes(projects));
    assert.ok(html.includes(contact));
    assert.match(html, new RegExp(`name="description" content="[^"]*${description}`));
    assert.ok(html.includes('hrefLang="es"'));
    assert.ok(html.includes('hrefLang="en"'));
    assert.ok(html.includes('hrefLang="x-default"'));
    for (const id of ["inicio", "proyectos", "experiencia", "sobre-mi", "contacto"]) {
      assert.ok(html.includes(`id="${id}"`), `missing anchor ${id}`);
      assert.ok(html.includes(`href="#${id}"`), `missing link ${id}`);
    }
    for (const name of ["YECTO", "MotorDesk", "Docivo", "Serviserc", "SPlay GO", "Ataraxia Timer", "Aputrak"]) assert.ok(html.includes(name));
  }
  assert.ok(english.includes("Freelance Web Developer"));
  assert.ok(english.includes("REST API for managing reservations"));
  assert.ok(english.includes('placeholder="Your name"'));
  assert.ok(spanish.includes('placeholder="Tu nombre"'));
  assert.ok(english.includes('rel="canonical" href="https://vacris.pages.dev/en"'));
});
