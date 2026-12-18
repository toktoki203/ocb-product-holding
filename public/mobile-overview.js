(() => {
 const board = document.getElementById('home-ranking');
 const mobile = matchMedia('(max-width:660px)');
 let mobileOpen = false;
 const sync = () => { board.open = !mobile.matches || mobileOpen; };
 sync();
 mobile.addEventListener('change', sync);
 board.addEventListener('toggle', () => {
   if (mobile.matches) mobileOpen = board.open;
 });

})();
