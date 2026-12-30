// By Cory
// https://cory.jcink.net/

$(function() {
    if (location.href.indexOf('Post&CODE=02') !== -1 || location.href.indexOf('Post&CODE=08') !== -1) {
        $('#enter-your-post-header').after('<tr id="post-tags"><td class="pformleft">Post Tags<br /><small>Separate with a comma (,)</small></td><td class="pformright"><input type="text" size="40" name="PostTags" class="forminput" /></td></tr>');

        if ($('textarea[name="Post"]').val().includes('[tags]')) {
            $('#post-tags input').val($('textarea[name="Post"]').val().match(/\[tags\](.+?)\[\/tags\]/g).toString().replace('[tags]', '').replace('[/tags]', ''));
            $('textarea[name="Post"]').val($('textarea[name="Post"]').val().replace(/\[tags\](.+?)\[\/tags\]/i, ''));
        }

        $('input[value="Add Reply"], input[value="Submit Modified Post"]').click(function() {
            if ($('#post-tags input').val() !== '') {
                $('textarea[name="Post"]').val($('textarea[name="Post"]').val() + '[tags]' + $('#post-tags input').val() + '[/tags]');
            }
        });
    }

    $('div.postcolor:contains([tags])').each(function() {
        $(this).html($(this).html().replace(/\[tags\](.+?)\[\/tags\]/i, '<span class="pTags" style="display: none">$1</span>'));
        let tags = $(this).parents('.post-row-whole').find('span.pTags').html().split(',');
        let $this = $(this);

        $(tags).each(function(i) {
            $('<a href="/index.php?act=Search&q=' + tags[i] + '&f=&u=&rt=posts">' + tags[i] + '</a>').appendTo($this.parents('.post-row-whole').find('.tags'));
        });

        $(this).parents('.post-row-whole').find('.tags').prepend('<strong>Post Tags</strong>: ').find('a:not(:last)').after(', ');
    });
});
