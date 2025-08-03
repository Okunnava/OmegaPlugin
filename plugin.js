(function () {
    var PLUGIN = {
        name: 'Omega',
        icon: 'https://i.imgur.com/8bUyRjD.png',
        version: 1,
        start: 'main'
    };

    var HOST = 'https://hdrezka.ag'; // Рабочее зеркало

    function main() {
        UI.Title('Omega');
        UI.List([
            { title: ' Фильмы', url: HOST + '/films/' },
            { title: ' сериалы', url: HOST + '/series/' },
            { title: ' ТОП 100', url: HOST + '/top100/' }
        ], function (item) {
            loadPage(item.url);
        });
    }

    function loadPage(url) {
        Loader.Show();
        Request.get(url, {}, function (res) {
            var html = res.text;
            var movies = [];
            var regex = /<a[^>]+href="([^"]+)"[^>]*class="th-in"[^>]*>\s*<img[^>]+alt="([^"]+)"[^>]*src="([^"]+)"/g;
            var match;

            while ((match = regex.exec(html)) !== null) {
                movies.push({
                    title: match[2],
                    image: match[3],
                    url: 'https://hdrezka.ag' + match[1],
                    parser: 'loadSources'
                });
            }

            Loader.Hide();
            UI.List(movies, function (item) {
                loadSources(item);
            });
        });
    }

    function loadSources(movie) {
        Loader.Show();
        Request.get(movie.url, {}, function (res) {
            var iframe = res.text.match(/<iframe[^>]+src="([^"]+player[^"]+)"/i);
            if (iframe) {
                var src = iframe[1];
                if (!src.startsWith('http')) src = 'https://hdrezka.ag' + src;
                UI.Video([{ url: src, title: 'Видео' }]);
            } else {
                UI.Alert('Видео не найдено');
            }
            Loader.Hide();
        });
    }

    window.$plugins.load(PLUGIN);
})();
