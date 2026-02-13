$(function () {
    $(".openbtn").click(function () {
        $(this).toggleClass("active");
        $("#g-nav").toggleClass("panelactive");
        $("#js-overlay").toggleClass("is-active");
        $("body").toggleClass("no-scroll");
    });

    $("#g-nav a, #js-overlay").click(function () {
        $(".openbtn").removeClass("active");
        $("#g-nav").removeClass("panelactive");
        $("#js-overlay").removeClass("is-active");
        $("body").removeClass("no-scroll");
    });
});

// アコーディオンをクリックした時の動作
$(".accordion-title").on("click", function () {
    // タイトル要素をクリックしたら、一旦開いている他のアコーディオンをすべて閉じる
    $(".accordion-box").slideUp(500);

    var findElm = $(this).next(".accordion-box"); // タイトル直後のエリアを取得

    if ($(this).hasClass("close")) {
        // すでに開いているものをクリックした場合は、タイトルからcloseクラスを消す（スライドアップは上で実行済み）
        $(this).removeClass("close");
    } else {
        // 他のすべてのタイトルからcloseクラスを除去
        $(".accordion-title").removeClass("close");
        // クリックしたタイトルにcloseクラスを付与
        $(this).addClass("close");
        // ターゲットのアコーディオンを開く
        $(findElm).slideDown(500);
    }
});
