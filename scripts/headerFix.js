<script>
// Added to the footer of the LibGuides system.
// Failsafe that ensures the guide h1 and description never show up in the wrong place.
(function () {
  var main = document.querySelector('#s-lg-guide-main');
  var heading1 = document.querySelector('#s-lg-guide-header-info > h1');
  var guideDesc = document.querySelector('div#s-lg-guide-desc-container');
  if (!main) { return; }
  // Same order as before: description ends up above the h1.
  if (heading1) { main.prepend(heading1); }
  if (guideDesc) { main.prepend(guideDesc); }
})();
</script>
