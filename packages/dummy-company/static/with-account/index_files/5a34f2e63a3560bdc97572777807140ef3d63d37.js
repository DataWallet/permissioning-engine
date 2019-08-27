var currentPath = location.pathname;

jQuery(document).on('click mousemove',function(){
	loadjQuery();
})

function loadjQuery() {
var pathname = location.pathname;
var cartItems = "";
if(currentPath !== pathname){
currentPath = pathname;
jQuery(window).trigger('hashchange', pathname, cartItems);

}}