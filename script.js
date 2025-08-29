
      let slide = document.querySelectorAll('.slide-container1');
      let inde = 0;

      function nextt() {
        slide[inde].classList.remove('active');
        inde = (inde + 1) % slide.length;
        slide[inde].classList.add('active');

      }
      function prevv() {
        slide[inde].classList.remove('active');
        inde = (inde - 1 + slide.length) % slide.length;
        slide[inde].classList.add('active');

      }


      let slides = document.querySelectorAll('.slide-container');
      let index = 0;

      function next() {
        slides[index].classList.remove('active');
        index = (index + 1) % slides.length;
        slides[index].classList.add('active');

      }
      function prev() {
        slides[index].classList.remove('active');
        index = (index - 1 + slides.length) % slides.length;
        slides[index].classList.add('active');

      }

  