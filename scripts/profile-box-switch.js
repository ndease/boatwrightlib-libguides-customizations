// Move the profile box (#s-lg-col-0) under the main content below Bootstrap 5's "lg" breakpoint (992px),
// and back under the side nav on wider screens.
// Adapted from Marko Ilic, https://css-tricks.com/working-with-javascript-media-queries/
(function () {
  var mediaQuery = window.matchMedia('(max-width: 991.98px)');
  var profileBox = document.querySelector('#s-lg-col-0');
  var mainColumn = document.querySelector('#s-lg-col-1');
  var navTabs = document.querySelector('#s-lg-guide-tabs');
  if (!profileBox || !mainColumn || !navTabs) { return; }

  function handleTabletChange(e) {
    if (e.matches) {
      mainColumn.append(profileBox);
    } else {
      navTabs.append(profileBox);
    }
  }

  mediaQuery.addEventListener('change', handleTabletChange);
  handleTabletChange(mediaQuery);
})();
