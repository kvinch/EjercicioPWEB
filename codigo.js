function ocultar(){
            document.getElementById("p1").style.display= 'none';
        }

function holaMundo(){
    document.getElementById("p1").innerHTML = "Hola Javascript";
}

const card = document.getElementById("card");
card.addEventListener("mousemove", (e) => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const center = rect.width / 2;

  const percent = (x - center) / center;
  card.style.transform = `rotate(${percent * 10}deg)`;
});

card.addEventListener("mouseleave", () => {
  card.style.transform = "rotate(0deg)";
});