// If the right-hand column (#s-lg-col-2) of a side-nav guide has no boxes, let the main column use the full width.
(function () {
  var thirdColumnBoxes = document.querySelector('#s-lg-col-2 > .s-lg-col-boxes');
  var secondColumn = document.querySelector('#s-lg-col-1');
  if (thirdColumnBoxes && secondColumn && thirdColumnBoxes.children.length === 0) {
    secondColumn.classList.remove('col-md-8');
    secondColumn.classList.add('col-md-12');
  }
})();
