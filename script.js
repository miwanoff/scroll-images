window.onscroll = function () {
  function show() {
    let imgs = document.getElementsByTagName("img");
    for (let i = 0; i < imgs.length; i++) {
      let img = imgs[i];
      if (document.documentElement.scrollTop > 250) {
        if (img.classList.contains("left")) {
          img.classList.remove("left");
        }
        if (img.classList.contains("up")) {
          img.classList.remove("up");
        }
      }
      //   else {
      //     img.classList.add("left");
      //   }
      const planetElement = document.getElementById("planet");
      if (document.documentElement.scrollTop <= 250) {
        planetElement.src = "images/Mercury_in_true_color.png";
        planetElement.classList.remove("left-shift");
      }
      if (document.documentElement.scrollTop > 250) {
        planetElement.src = "images/The_Blue_Marble_(remastered).png";
      }

      if (document.documentElement.scrollTop > 400) {
        planetElement.classList.add("left-shift");
      }

      if (document.documentElement.scrollTop > 800) {
        planetElement.src = "images/111c5966-74c5-4838-a635-e17addb51c20.png";
      }

      if (document.documentElement.scrollTop > 1200) {
        planetElement.src = "images/58d713c2-b2fd-4908-b09b-15ac1030a762.png";
      }
    }
  }
  show();
};
