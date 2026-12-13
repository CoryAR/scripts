// By Cory
// https://cory.jcink.net/

export default function init({
    likesFID,
    auth_key,
    username
}) {
    var likesExists;
    var likesTID;

    function hoverPopup() {
        $('.like').hover(function() {
            $(this).next().show();
        }, function() {
            $(this).next().hide();
        });
    }

    $('.like').one('mouseenter', function() {
        likesExists = 0;
        const pID = $(this).parents('.post-row-whole').find('.pid').text();
        const $this = $(this);
        const pos = $(this).position();

        $.get('/index.php?act=Search&q="' + pID + '-Likes"&f=' + likesFID + '&u=&rt=topics', function(sData) {
            $.get($('a', sData).attr('href'), function(nSData) {
                $('#search-topics a[href*="showtopic"]:not(a[href*="&view"])', nSData).each(function() {
                    if ($(this).text() === pID + '-Likes') {
                        const usersArr = [];
                        const $this2 = $(this);
                        likesExists = 1;
                        likesTID = $(this).attr('href').split('showtopic=')[1].split('&hl=')[0];
                        $.get('/index.php?s=&act=Stats&CODE=who&t=' + likesTID, function(data) {
                            $('a[href*="showuser"]', data).each(function() {
                                usersArr.push($(this).text());
                            });

                            $this.after('<div class="like-user tableborder" style="top: ' + pos.top + 'px; left: calc(' + pos.left + 'px + 25px); position: absolute; z-index: 999; border-radius: 0 5px 5px 5px"><div class="row2" style="border-radius: 0 5px 5px 5px"><span class="like-num">' + parseInt(parseInt($this2.parents().find('td.row4:last').text(), 10) + 1, 10) + '</span> Like<span class="like-s">s</span><br><em>Liked by:</em> ' + usersArr + '</div></div>');

                            $this.parents('.post-row-whole').find('.like-user').html($this.parents('.post-row-whole').find('.like-user').html().replace(/,/g, ', '));

                            if ($this.parents('.post-row-whole').find('.like-num').text() === '1') {
                                $this.parents('.post-row-whole').find('.like-s').hide();
                            }

                            hoverPopup();
                        });
                    }
                });
            });
        });
    });

    $('.like').one('click', function() {
        const pID = $(this).parents('.post-row-whole').find('.pid').text();
        const pos = $(this).position();
        const $this = $(this);

        if (likesExists === 1) {
            likesExists = 0;
            $.get('/index.php?s=&act=Stats&CODE=who&t=' + likesTID, function(data) {
                const usersArr = [];

                $('a[href*="showuser"]', data).each(function() {
                    usersArr.push($(this).text());
                });

                if ($.inArray(username, usersArr) === -1) {
                    $.post('/index.php?', {
                        st: '0',
                        act: 'Post',
                        f: likesFID,
                        auth_key: auth_key,
                        CODE: '03',
                        t: likesTID,
                        Post: 'Content',
                        success: function() {
                            $this.parents('.post-row-whole').find('.like-num').text(parseInt(parseInt($this.parents('.post-row-whole').find('.like-num').text(), 10) + 1, 10));
                            $this.parents('.post-row-whole').find('.like-user .row2').append(', ' + username);
                            $this.parents('.post-row-whole').find('.like-s').show();
                        }
                    });
                } else {
                    alert('You have already liked this post');
                }
            });
        } else {
            $.post('/index.php?', {
                st: '0',
                act: 'Post',
                f: likesFID,
                auth_key: auth_key,
                CODE: '01',
                TopicTitle: pID + '-Likes',
                Post: 'Content',
                success: function() {
                    $this.after('<div class="like-user tableborder" style="top: ' + pos.top + 'px; left: calc(' + pos.left + 'px + 25px); position: absolute; z-index: 999; border-radius: 0 5px 5px 5px"><div class="row2" style="border-radius: 0 5px 5px 5px"><span class="like-num">1</span> Like<br><em>Liked by:</em> ' + username + '</div></div>');
                    hoverPopup();
                }
            });
        }
    });

    $('#active-topics a[href*="showforum=' + likesFID + '"], #search-topics a[href*="showforum=' + likesFID + '"]').parent('td.row4').parent('tr').hide();
}
