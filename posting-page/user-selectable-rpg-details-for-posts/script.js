// By Cory
// https://cory.jcink.net/

export default function init({
    avatar,
    gif,
    username,
    details
}) {
    if (details.enable === true) {
        $('#post-icon-options').after('<tr id="post-details-selection"><td class="pformleft">Character Details</td><td class="pformright"><input type="text" class="forminput"></td></tr>');
    }

    if (username.enable === true) {
        $('#post-icon-options').after('<tr id="post-name-selection"><td class="pformleft">Character Name</td><td class="pformright"><input type="text" class="forminput"></td></tr>');
    }

    if (gif.enable === true) {
        $('#post-icon-options').after('<tr id="post-gif-selection"><td class="pformleft">Character GIF</td><td class="pformright"><select class="forminput" style="vertical-align: top"><option value="-1">Choose GIF</option></select></td></tr>');
    }

    if (avatar.enable === true) {
        $('#post-icon-options').after('<tr id="post-avatar-selection"><td class="pformleft">Character Avatar</td><td class="pformright"><select class="forminput" style="vertical-align: top"><option value="-1">Choose Avatar</option></select></td></tr>');
    }

    if ($('#post-avatar-selection').length || $('#post-gif-selection').length) {
        $.get('/index.php?act=UserCP&CODE=01', function(data) {
            const aSelection = $('td.pformleft:contains(' + avatar.fieldName + ') + td textarea', data).val().split('\n');
            const gSelection = $('td.pformleft:contains(' + gif.fieldName + ') + td textarea', data).val().split('\n');

            $(aSelection).each(function(i) {
                const avatarName = aSelection[i].split('~')[0];
                const avatarURL = aSelection[i].split('~')[1];
                $('#post-avatar-selection select').append('<option value="' + avatarURL + '">' + avatarName + '</option>');
            });

            $(gSelection).each(function(i) {
                const gifName = gSelection[i].split('~')[0];
                const gifURL = gSelection[i].split('~')[1];
                $('#post-gif-selection select').append('<option value="' + gifURL + '">' + gifName + '</option>');
            });
        });
    }

    $('#post-avatar-selection select').change(function() {
        if ($(this).val() !== '-1') {
            const nameVal = $(this).find('option:selected').text();
            const URLVal = $(this).val();
            $(this).next('img').remove();
            $(this).after(' <img src="' + URLVal + '" alt="' + nameVal + '" style="max-width: ' + avatar.dimensions + 'px; max-height: ' + avatar.dimensions + 'px">');

            if ($('textarea[name="Post"]').val().indexOf('[AI=') !== -1) {
                $('textarea[name="Post"]').val($('textarea[name="Post"]').val().replace(/ \[AI=(.+?)\]/i, ''));
            }

            $('textarea[name="Post"]').val($('textarea[name="Post"]').val() + ' [AI=' + URLVal + ']');
        }
    });

    $('#post-gif-selection select').change(function() {
        if ($(this).val() !== '-1') {
            const nameVal = $(this).find('option:selected').text();
            const URLVal = $(this).val();
            $(this).next('img').remove();
            $(this).after(' <img src="' + URLVal + '" alt="' + nameVal + '" style="max-width: ' + gif.dimensions + 'px; max-height: ' + gif.dimensions + 'px">');

            if ($('textarea[name="Post"]').val().indexOf('[AG=') !== -1) {
                $('textarea[name="Post"]').val($('textarea[name="Post"]').val().replace(/ \[AG=(.+?)\]/i, ''));
            }

            $('textarea[name="Post"]').val($('textarea[name="Post"]').val() + ' [AG=' + URLVal + ']');
        }
    });

    $('#post-name-selection input').blur(function() {
        if ($(this).val() !== '') {
            const username = $(this).val();

            if ($('textarea[name="Post"]').val().indexOf('[NI=') !== -1) {
                $('textarea[name="Post"]').val($('textarea[name="Post"]').val().replace(/ \[NI=(.+?)\]/i, ''));
            }

            $('textarea[name="Post"]').val($('textarea[name="Post"]').val() + ' [NI=' + username + ']');
        }
    });

    $('#post-details-selection input').blur(function() {
        if ($(this).val() !== '') {
            const details = $(this).val();

            if ($('textarea[name="Post"]').val().indexOf('[DI=') !== -1) {
                $('textarea[name="Post"]').val($('textarea[name="Post"]').val().replace(/ \[DI=(.+?)\]/i, ''));
            }

            $('textarea[name="Post"]').val($('textarea[name="Post"]').val() + ' [DI=' + details + ']');
        }
    });

    $('.postcolor:contains([AI=)').each(function() {
        $(this).html($(this).html().replace(/\[AI=(.+?)\]/i, '<span class="my_avatar" style="display: none">$1</span>'));
        const myAvatar = $(this).find('span.my_avatar').text();

        if (avatar.type === 'img') {
            $(this).parents('.post-row-whole').find(avatar.selector).attr('src', myAvatar);
        } else if (avatar.type === 'bg') {
            $(this).parents('.post-row-whole').find(avatar.selector).css('background-image', 'url(' + myAvatar + ')');
        }
    });

    $('.postcolor:contains([AG=)').each(function() {
        $(this).html($(this).html().replace(/\[AG=(.+?)\]/i, '<span class="my_gif" style="display: none">$1</span>'));
        const myGIF = $(this).find('span.my_gif').text();

        if (gif.type === 'img') {
            $(this).parents('.post-row-whole').find(gif.selector).attr('src', myGIF);
        } else if (gif.type === 'bg') {
            $(this).parents('.post-row-whole').find(gif.selector).css('background-image', 'url(' + myGIF + ')');
        }
    });

    $('.postcolor:contains([NI=)').each(function() {
        $(this).html($(this).html().replace(/\[NI=(.+?)\]/i, '<span class="my_name" style="display: none">$1</span>'));
        const myName = $(this).find('span.my_name').text();
        $(this).parents('.post-row-whole').find(username.selector).text(myName);
    });

    $('.postcolor:contains([DI=)').each(function() {
        $(this).html($(this).html().replace(/\[DI=(.+?)\]/i, '<span class="my_details" style="display: none">$1</span>'));
        const myDetails = $(this).find('span.my_details').text();
        $(this).parents('.post-row-whole').find(details.selector).text(myDetails);
    });
}
