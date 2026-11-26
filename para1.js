
function calcular() {
  let ok = 0, mal = 0;
  const claves = ['A', 'A', 'A', 'A', 'A'];

  for (let i = 0; i < 5; i++) {
    const ops = document.getElementsByName('p' + (i + 1));
    for (let j = 0; j < ops.length; j++) {
      if (ops[j].checked) ops[j].value === claves[i] ? ok++ : mal++;
    }
  }
  alert(`Correctas: ${ok} | Incorrectas: ${mal}`);
}