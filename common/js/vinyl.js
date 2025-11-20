$(document).ready(function(){
  changeSection();
  checkingCardsWare();
  checkingCardsBluetooh();
  calculateWare();
  calculateBluetooh();
  modalDescription();
  changeProductModal();
});//ready

// start functions
function changeSection() {
  $('.select-ssb__item').on('click', function () {
    var kit = $(this).data('kit');
    $('section').not('.section1').attr("data-active", kit);
    $('.select-kit').removeClass('bluetooh').removeClass('wire');
    $('.select-kit').addClass(kit);
    $('.select-ssb__item').removeClass('active');
    $(this).addClass('active');
  });
  $('div.select-sb__item.active').first().trigger('click');
}

function checkingCardsWare() {
  var checkingWire = $('.row-wire .action-body .checkbox input[type="checkbox"]');
  checkingWire.parents('.prod-card').addClass('check');
  checkingWire.change(function () {
    if($(this).prop("checked")){
      $(this).parents('.row-wire .prod-card').addClass('check');
      var dataMemberNew = $(this).parents('.row-wire .prod-card').find('.price-new').attr('data-member');
      var dataMemberOld = $(this).parents('.row-wire .prod-card').find('.price-old').attr('data-member');
      $(this).parents('.row-wire .prod-card').find('.price-new').attr('data-price',dataMemberNew);
      $(this).parents('.row-wire .prod-card').find('.price-old').attr('data-price',dataMemberOld);
      $(this).parents('.row-wire .prod-card').find('.price-new').attr('data-member','0');
      $(this).parents('.row-wire .prod-card').find('.price-old').attr('data-member','0');
    } else{
      $(this).parents('.row-wire .prod-card').removeClass('check');
      var dataPriceNew = $(this).parents('.row-wire .prod-card').find('.price-new').attr('data-price');
      var dataPriceOld = $(this).parents('.row-wire .prod-card').find('.price-old').attr('data-price');
      $(this).parents('.row-wire .prod-card').find('.price-new').attr('data-price','0');
      $(this).parents('.row-wire .prod-card').find('.price-old').attr('data-price','0');
      $(this).parents('.row-wire .prod-card').find('.price-new').attr('data-member',dataPriceNew);
      $(this).parents('.row-wire .prod-card').find('.price-old').attr('data-member',dataPriceOld);
    }
    calculateWare();
  });
}

function checkingCardsBluetooh() {
  var checkingBlue = $('.row-bluetooh .action-body .checkbox input[type="checkbox"]');
  checkingBlue.parents('.prod-card').addClass('check');
  checkingBlue.change(function () {
    if($(this).prop("checked")){
      $(this).parents('.row-bluetooh .prod-card').addClass('check');
      var dataMemberNew = $(this).parents('.row-bluetooh .prod-card').find('.price-new').attr('data-member');
      var dataMemberOld = $(this).parents('.row-bluetooh .prod-card').find('.price-old').attr('data-member');
      $(this).parents('.row-bluetooh .prod-card').find('.price-new').attr('data-price',dataMemberNew);
      $(this).parents('.row-bluetooh .prod-card').find('.price-old').attr('data-price',dataMemberOld);
      $(this).parents('.row-bluetooh .prod-card').find('.price-new').attr('data-member','0');
      $(this).parents('.row-bluetooh .prod-card').find('.price-old').attr('data-member','0');
    } else{
      $(this).parents('.row-bluetooh .prod-card').removeClass('check');
      var dataPriceNew = $(this).parents('.row-bluetooh .prod-card').find('.price-new').attr('data-price');
      var dataPriceOld = $(this).parents('.row-bluetooh .prod-card').find('.price-old').attr('data-price');
      $(this).parents('.row-bluetooh .prod-card').find('.price-new').attr('data-price','0');
      $(this).parents('.row-bluetooh .prod-card').find('.price-old').attr('data-price','0');
      $(this).parents('.row-bluetooh .prod-card').find('.price-new').attr('data-member',dataPriceNew);
      $(this).parents('.row-bluetooh .prod-card').find('.price-old').attr('data-member',dataPriceOld);
    }
    calculateBluetooh();
  });
}

function calculateWare() {
	var priceNew = $(".row-wire .action-body .price-new").map(function(){
		return $(this).attr('data-price');
	}).get();
	var priceOld = $(".row-wire .action-body .price-old").map(function(){
		return $(this).attr('data-price');
	}).get();
	sumNew = parseInt(eval(priceNew.join("+"))).toLocaleString('ru');
	sumOld = parseInt(eval(priceOld.join("+"))).toLocaleString('ru');
	$('.row-wire .total-price .price-new .price-value').html('').append(sumNew);
	$('.row-wire .total-price .price-old .price-value').html('').append(sumOld);
}

function calculateBluetooh() {
	var priceNew = $(".row-bluetooh .action-body .price-new").map(function(){
		return $(this).attr('data-price');
	}).get();
	var priceOld = $(".row-bluetooh .action-body .price-old").map(function(){
		return $(this).attr('data-price');
	}).get();
	sumNew = parseInt(eval(priceNew.join("+"))).toLocaleString('ru');
	sumOld = parseInt(eval(priceOld.join("+"))).toLocaleString('ru');
	$('.row-bluetooh .total-price .price-new .price-value').html('').append(sumNew);
	$('.row-bluetooh .total-price .price-old .price-value').html('').append(sumOld);
}

function modalDescription() {
	var desc = $('.modal .modal-card--desc');
	desc.each(function () {
		var descHtml = $(this).html();
		$(this).attr('title',descHtml)
	});

  var modalPriceNew = $('.modal .price-new');
  modalPriceNew.each(function () {
		var newPriceVal = $(this).data('price').toLocaleString('ru');
		$(this).html('<span class="price-new--value">'+newPriceVal+'</span> <i class="far fa-ruble-sign"></i>');
	});

  var modalPriceOld = $('.modal .price-old');
  modalPriceOld.each(function () {
		var oldPriceVal = $(this).data('price').toLocaleString('ru');
		$(this).html('<span class="price-old--value">'+oldPriceVal+'</span> <i class="far fa-ruble-sign"></i>');
	});
}

function changeProductModal() {
  $('.catalog-item .item-button').click(function () {
    var modalPriceNew = $(this).parents('.catalog-item').find('.price-new').attr('data-price');
    var modalPriceOld = $(this).parents('.catalog-item').find('.price-old').attr('data-price');
    var modalGroup = $(this).parents('.catalog-item').find('.item-button .btn').attr('data-group');
    var modalProdImg = $(this).parents('.catalog-item').find('.modal-card--img img').attr('src');
    var modalProdImgAlt = $(this).parents('.catalog-item').find('.modal-card--img img').attr('alt');
    var modalProdTitle = $(this).parents('.catalog-item').find('.modal-card--title').html();
    var priceNewCorrect = modalPriceNew.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    var priceOldCorrect = modalPriceOld.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    var actionCard = $('.action-body').find('.prod-card[data-group="' + modalGroup + '"]').addClass('change');
    actionCard.find('.prod-card--img img').attr('src',modalProdImg).attr('alt',modalProdImgAlt);
    actionCard.find('.prod-card--title').html(modalProdTitle);
    actionCard.find('.price-new').attr('data-price',modalPriceNew);
    actionCard.find('.price-new--value').html('').html(priceNewCorrect);
    actionCard.find('.price-old').attr('data-price',modalPriceOld);
    actionCard.find('.price-old--value').html('').html(priceOldCorrect);
    calculateWare();
    calculateBluetooh();
  });
}
// end functions
