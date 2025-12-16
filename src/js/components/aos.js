// AOS (Animate On Scroll) Component
import AOS from 'aos';

const initAOS = () => {
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100,
    delay: 0,
  });
};

export default initAOS;

