// By Cory
// https://cory.jcink.net/

export default function init({
    act,
    c
}) {
    let catIDs = [];
    let forumNames = [];
    let forumLinks = [];
    let forumIDs = [];
    let parentIDs = [];
    let subforumNames = [];
    let subforumLinks = [];
    let bColor = $("#sidebar").css("border-top-color");
    let navBar = $("#nav-bar");

    function renderNav(base) {
        navBar.find("> ul").html("");

        base.find("div.category").each(function() {
            let categoryID = $(this).find('.cat-id').text();
            let catName = $(this).find('.cat-name').text();

            navBar
                .find("ul")
                .append(
                    '<li class="cat-' +
                    categoryID +
                    '"><a class="titlemedium" style="border-top: 1px solid ' +
                    bColor +
                    "; border-bottom: 1px solid " +
                    bColor +
                    '" href="/index.php?c=' + categoryID + '">' +
                    catName +
                    "</a></li>"
                );
        });

        base.find("#sidebar a.titlemedium:eq(0)").css("border-top", "0");

        base.find("div.category .forum").each(function() {
            catIDs.push($(this).parents('.category').find(".cat-id").text());
            forumNames.push($(this).find('.forum-name').text());
            forumIDs.push($(this).find('.forum-id').text());
        });

        base.find('span.subforums a[href*="showforum"][title]').each(function() {
            parentIDs.push(
                $(this)
                .parents(".forum")
                .find(".forum-id")
                .text()
            );
            subforumNames.push($(this).text());
            subforumLinks.push($(this).attr("href"));
        });

        navBar.find("li").append('<ul class="row2"></ul>');

        navBar.find("li").each(function() {
            let $this = $(this);

            $(forumNames).each(function(i) {
                if ('cat-' + catIDs[i] === $this.attr("class")) {
                    $this
                        .find("ul")
                        .append(
                            '<li class="forum' +
                            forumIDs[i] +
                            '"><a href="/index.php?showforum=' + forumIDs[i] + ' ">' +
                            forumNames[i] +
                            "</a></li>"
                        );
                }
            });
        });

        navBar.find("ul ul li").append('<ul class="row2"></ul>');

        navBar.find("ul ul li").each(function() {
            let $this = $(this);

            $(subforumNames).each(function(i) {
                console.log("forum" + parentIDs[i] === $this.attr("class"));
                if ("forum" + parentIDs[i] === $this.attr("class")) {
                    $this
                        .find("ul")
                        .append(
                            '<li><a href="' +
                            subforumLinks[i] +
                            '">' +
                            subforumNames[i] +
                            "</a></li>"
                        );
                }
            });
        });

        navBar.find("ul ul ul:empty").remove();
        navBar.find("ul ul ul a").prepend("&middot; ");

        if ($("#sidebar").height() > $(window).height()) {
            $("#sidebar").css({
                "max-height": $(window).height() - 20 + "px",
                overflow: "auto",
            });
        }

        sessionStorage.setItem("nav-bar-sidebar", navBar.html());
    }

    if (location.search.length <= 1) {
        renderNav($(document.body));
    } else {
        const cachedValue = sessionStorage.getItem("nav-bar-sidebar");
        if (cachedValue) navBar.html(cachedValue);
        else
            $.get("/index.php", function(data) {
                const domParser = new DOMParser();
                const doc = domParser.parseFromString(data, "text/html");
                renderNav($(doc.body));
            });
    }
}
