// Etiquetas simples
outer: for (let r = 0; r < 3; r++) {
  for (let s2 = 0; s2 < 3; s2++) {
    if (r === 1 && s2 === 1) break outer;
    console.log(r, s2);
  }
}
