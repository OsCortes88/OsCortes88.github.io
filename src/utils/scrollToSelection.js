// Scrolls to the element with this id. The smooth scrolling comes from the
// scroll-smooth class on <html>, so it turns off for reduced motion.
export const scrollToSelection = (id) => {
  document.getElementById(id)?.scrollIntoView({ block: "start" });
};
