function searchMovie() {
  $('#movie-list').html(''); // clear isi sebelumnya

  $.ajax({
    url: 'https://www.omdbapi.com',
    type: 'get',
    dataType: 'json',
    data: {
      'apikey': '5947ee3b',
      's': $('#search-input').val()
    },
    success: function(result) {
      if (result.Response == "True") {
        let movies = result.Search;
        $('#movie-list').html('');

        $.each(movies, function(i, data) {
          $('#movie-list').append(`
            <div class="col-md-4">
              <div class="card mb-3">
                <img src="${data.Poster}" class="card-img-top" alt="${data.Title}">
                <div class="card-body">
                  <h5 class="card-title">${data.Title}</h5>
                  <h6 class="card-subtitle mb-2 text-body-secondary">${data.Year}</h6>
                  <a href="#" class="card-link">See Detail</a>
                </div>
              </div>
            </div>
          `);
        });

        $('#search-input').val(''); // kosongkan input setelah pencarian
      } else {
        $('#movie-list').html(`
          <div class="row">
            <div class="col text-center">
              <h1 class="fw-bold fs-1">Movie Not Found!</h1>
            </div>
          </div>
        `);
      }
    }
  });
}

$(document).ready(function() {
  // ketika form di-submit (klik tombol / tekan Enter)
  $('#search-form').on('submit', function(e) {
    e.preventDefault(); // cegah reload halaman
    searchMovie();
  });
});
