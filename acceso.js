// Comprobación de la palabra de paso sin guardarla en el código.
// El destino va cifrado (AES-GCM, clave PBKDF2-SHA256) y solo se descifra con la palabra correcta.
// Para cambiar la palabra hay que volver a cifrar los destinos (instrucciones fuera del repositorio).
window.glpAcceso = function (palabra, d) {
  function b(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }
  if (!window.crypto || !crypto.subtle) return Promise.resolve(null);
  return crypto.subtle.importKey('raw', new TextEncoder().encode(palabra.trim().toUpperCase()), 'PBKDF2', false, ['deriveKey'])
    .then(function (base) {
      return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b(d.sal), iterations: d.it, hash: 'SHA-256' },
        base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    })
    .then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b(d.iv) }, k, b(d.ct)); })
    .then(function (t) { return new TextDecoder().decode(t); })
    .catch(function () { return null; });
};
