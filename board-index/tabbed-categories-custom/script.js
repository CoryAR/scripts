// By Cory
// https://cory.jcink.net/

$(function() {
    $('.category + .category').hide();
    $('.category:eq(0)').before('<div id="cat_selection" style="margin: 10px 0"></div>');

    $('.category').each(function() {
        let catName = $.trim($(this).find('.cat-name').text());

        $('#cat_selection').append('<input type="button" class="forminput" value="' + catName + '" style="margin: 10px 2.5px 0">');
    });

    $('#cat_selection').append('<input type="button" id="show_all" class="forminput" value="Show All" style="margin: 10px 2.5px 0">');

    let showForum = function(index) {
        $('.category').hide();
        $('.category:eq(' + index + ')').fadeIn('slow');
        localStorage.setItem('buttonClick', index);
    };

    let showAll = function() {
        $('.category').fadeIn('slow');
        localStorage.setItem('buttonClick', 'all');
    };

    $('#cat_selection input').not('#show_all').click(function() {
        showForum($(this).index());
    });

    $('#show_all').click(showAll);

    let buttonClick = localStorage.getItem('buttonClick');
    if (buttonClick === 'all') {
        showAll();
    } else if ($.isNumeric(buttonClick)) {
        showForum(buttonClick);
    }
});
