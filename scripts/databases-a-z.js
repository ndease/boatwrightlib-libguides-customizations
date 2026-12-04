<script>
// Move the A-Z breadcrumb into the page header.
(function () {
  var bcNav = document.querySelector('#s-lib-bc');
  var header = document.querySelector('header');
  if (!bcNav || !header) { return; }
  header.append(bcNav);
  bcNav.className = 'container';
})();
</script>
