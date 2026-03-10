gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

ScrollSmoother.create({
  smooth: 1,
  effects: true,
});

function animarPagina() {
  gsap.from(".hero", {
    opacity: 0,
    duration: 1.5,
  });

  gsap.from("picture:nth-child(2)", {
    y: 80,
    duration: 1.5,
  });

  gsap.from("picture:nth-child(1)", {
    y: -80,
    duration: 1.5,
  });

  gsap.from(".card", {
    opacity: 0,
    duration: 1.5,
    y: 30,
    filter: "blur(10px)",
    stagger: 0.3,
    scrollTrigger: {
      trigger: ".cards",
      start: "0% 80%",
      end: "100% 65%",
      scrub: 1,
    },
  });

  gsap.from(".secaoObrigado ul li", {
    opacity: 0,
    stagger: 0.3,
    duration: 1.5,
    filter: "blur(10px)",
    scrollTrigger: {
      trigger: ".secaoObrigado ul",
      start: "0% 90%",
      end: "100% 50%",
      scrub: 2,
    },
  });

  gsap.from("footer", {
    y: "-30%",
    immediateRender: false,
    scrollTrigger: {
      trigger: "footer",
      scrub: true,
      invalidateOnRefresh: true,
      end: "100% 100%",
    },
  });

  // SELECIONAR TODOS OS ELEMENTOS QUE CONTENHAM A CLASSE .textoSplit

  const grupoTextoSplit = document.querySelectorAll(".textoSplit");

  // ANIMAR OS ELEMENTOS DE FORMA INDEPENDENTE

  grupoTextoSplit.forEach((textoUnicoSplit) => {
    const split = SplitText.create(textoUnicoSplit, {
      type: "lines, words, chars",
      mask: "lines",
    });

    gsap.from(split.chars, {
      y: 40,
      stagger: 0.03,
      duration: 0.3,
      opacity: 0,
      scrollTrigger: {
        trigger: textoUnicoSplit,
      },
    });
  });
}

// PRELOADER
const tl = gsap.timeline({
  onComplete() {
    animarPagina();
    gsap.to("#preloader", {
      opacity: 0,
      onComplete() {
        gsap.to("#preloader", {
          display: "none",
        });
      },
    });
  },
});

tl.to("#preloader path", {
  duration: 1.5,
  strokeDashoffset: 0,
});

tl.to("#preloader path", {
  fill: "rgb(188, 11, 11)",
  strokeDashoffset: 0,
  duration: 0.5,
});