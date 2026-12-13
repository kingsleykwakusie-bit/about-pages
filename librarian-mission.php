<?php $title='Home | St. Ambrose College of Education | Official Website'; $appVersion='261205';?>
<!DOCTYPE HTML>

    <html lang="en">
    <head>
        <?php include_once('./_webfilx/_inkludx/master/head.php');?>
    </head>

    <body class="bg-light text-secondary" style="--bs-body-font-family: 'Roboto', sans-serif;">

    <!-- ======================= Header ======================= -->

        <?php include_once('./_webfilx/_inkludx/master/header.php');?>

            <header class="text-white py-5" style="background-color: #1e5050; margin-top: 4.8rem;">
                <div class="container">
                    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3">
                        <div>
                            <span class="badge bg-warning text-dark fw-bold text-uppercase mb-2">Library Services &amp;
                                Information Resources</span>
                            <h1 class="display-5 fw-normal mb-1">Library Mission</h1>
                            <p class="lead fs-6 text-white-50 mb-0">Office of the Chief Librarian &bull; St. Ambrose College of
                                Education, Dormaa Akwamu</p>
                        </div>
                        <a href="librarian.php" class="btn btn-outline-light btn-sm">&larr; Back to Chief Librarian</a>
                    </div>
                </div>
            </header>

            <main class="container py-4">
                <section class="py-0 bg-light text-start">
                    <div class="row gx-5 align-items-start">

                        <!-- Left Column: Navigation -->
                        <div class="col-12 col-lg-3 mb-4 mb-lg-0">
                            <h1 class="fs-5 fw-normal text-success mb-2">
                                Mr. Judius Maabobr-Zume Baada
                            </h1>
                            <p class="fs-6 fw-semibold text-secondary mb-4">
                                Acting College Librarian
                            </p>

                            <nav aria-label="Library Resources Navigation">
                                <div class="list-group list-group-flush border-top border-bottom">
                                    <a href="librarian-gallery.php"
                                        class="list-group-item list-group-item-action bg-transparent text-primary fs-5 py-3 px-0">
                                        Gallery
                                    </a>
                                    <a href="librarian-vision.php"
                                        class="list-group-item list-group-item-action bg-transparent text-primary fs-5 py-3 px-0">
                                        Vision
                                    </a>
                                    <a href="librarian-mission.php"
                                        class="list-group-item list-group-item-action bg-transparent text-success fw-bold fs-5 py-3 px-0"
                                        aria-current="page">
                                        Mission
                                    </a>
                                </div>
                            </nav>
                        </div>

                        <!-- Right Column: Mission Content -->
                        <div class="col-12 col-lg-9">
                            <div class="card border-0 bg-white p-4 mb-4 shadow-sm">
                                <span
                                    class="badge bg-success-subtle text-success text-uppercase fw-semibold px-3 py-2 mb-3 align-self-start fs-6">
                                    <i class="bi bi-bullseye me-2"></i>Our Mission Statement
                                </span>
                                <p class="fs-5 fw-normal text-secondary mb-0">
                                    To acquire, organise, and provide access to relevant print and electronic information
                                    resources, and to support teaching, learning, and research through efficient and
                                    user-friendly library services.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <!-- Footer -->

        <?php include_once('./_webfilx/_inkludx/master/footer.php');?>

    </body>

</html>