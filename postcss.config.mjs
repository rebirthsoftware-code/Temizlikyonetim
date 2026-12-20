/* İkinci eklenti, @layer kullanmayan eski tarayıcılarda da stillerin çalışması için katmanları düz kurallara çevirir. */
export default { plugins: { "@tailwindcss/postcss": {}, "@csstools/postcss-cascade-layers": {} } };
