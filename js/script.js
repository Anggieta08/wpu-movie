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
                  <!-- perbaikan di sini: tambahkan class see-detail -->
                  <a href="#" class="see-detail btn btn-link p-0" data-bs-toggle="modal" data-bs-target="#exampleModal" data-id="${data.imdbID}">See Detail</a>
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

  // ketika tombol See Detail diklik
  $('#movie-list').on('click', '.see-detail', function(e) {
    e.preventDefault(); // cegah reload

    let imdbID = $(this).data('id');

    $.ajax({
      url: 'https://www.omdbapi.com',
      type: 'get',
      dataType: 'json',
      data: {
        'apikey': '5947ee3b',
        'i': imdbID
      },
      success: function(movie) {
        if (movie.Response === "True") {
          let poster = movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image";

          $('.modal-title').text(movie.Title);
          $('.modal-body').html(`
            <div class="container-fluid">
              <div class="row">
                <div class="col-md-4">
                  <img src="${poster}" class="img-fluid">
                </div>
                <div class="col-md-8">
                  <ul class="list-group">
                    <li class="list-group-item"><h3>${movie.Title}</h3></li>
                    <li class="list-group-item"><strong>Released:</strong> ${movie.Released}</li>
                    <li class="list-group-item"><strong>Genre:</strong> ${movie.Genre}</li>
                    <li class="list-group-item"><strong>Director:</strong> ${movie.Director}</li>
                    <li class="list-group-item"><strong>Actors:</strong> ${movie.Actors}</li>
                    <li class="list-group-item"><strong>Plot:</strong> ${movie.Plot}</li>
                  </ul>
                </div>
              </div>
            </div>
          `);
        }
      }
    });
  });
});
