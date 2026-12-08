/* Content registry. Data files call ANAT.lesson({...}); app.js renders them. */
window.ANAT = {
  modules: [],
  lessons: [],
  module: function (m) { this.modules.push(m); },
  lesson: function (l) { this.lessons.push(l); }
};
