// By Cory
// https://cory.jcink.net/

export default function init({
    likesFID,
    auth_key,
    username
}) {
    var likesExists;
    var likesTID;

    $('.like').one('mouseenter', function() {
        const pID = $(this).parents('.post-row-whole').find('.pid').text();
        const $this = $(this);
        let usersArr = [];

        $.get('/index.php?act=Search&q="' + pID + '-Likes"&f=' + likesFID + '&u=&rt=topics', function(sData) {
            $.get($('a', sData).attr('href'), function(nSData) {
                $('#search-topics a[href*="showtopic"]:not(a[href*="&view"])', nSData).each(function() {
                    if ($(this).text() === pID + '-Likes') {
                        const $this2 = $(this);
                        likesExists = 1;
                        likesTID = $(this).attr('href').split('showtopic=')[1].split('&hl=')[0];
                        $.get('/index.php?s=&act=Stats&CODE=who&t=' + likesTID, function(data) {
                            $('a[href*="showuser"]', data).each(function() {
                                usersArr.push($(this).text());
                            });

                            $this.after('<span class="like-num">' + parseInt(parseInt($this2.parents().find('td.row4:last').text(), 10) + 1, 10) + '</span> Like<span class="like-s">s</span><br><span class="like-user">' + usersArr + '</span>');

                            $this.parents('.post-row-whole').find('.like-user').html($this.parents('.post-row-whole').find('.like-user').html().replace(/,/g, ', '));

                            if ($this.parents('.post-row-whole').find('.like-num').text() === '1') {
                                $this.parents('.post-row-whole').find('.like-s').hide();
                            }
                        });
                    }
                });
            });
        });
    });

    $('.like').one('click', function() {
        const pID = $(this).parents('.post-row-whole').find('.pid').text();
        const $this = $(this);

        if (localStorage.getItem('likes_' + pID) !== 'true') {
            localStorage.setItem('likes_' + pID, true);

            if (likesExists === 1) {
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
                        $this.parents('.post-row-whole').find('.like-user').append(', ' + username);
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
                        $this.after('<span class="like-num">1</span> Like<br><span class="like-user">' + username + '</span>');
                    }
                });
            }
        } else {
            alert('You have already liked this post');
        }
    });

    $('#active-topics a[href*="showforum=' + likesFID + '"], #search-topics a[href*="showforum=' + likesFID + '"]').parent('td.row4').parent('tr').hide();
}
