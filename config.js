/*
  QRARG Learn: settings for the server it runs on. Edit them here after deploying; nothing has to be rebuilt.

  siteUrl      Where the QRARG website's home page is. Log in, Join, the logo menu and the
               QRARG Peoples links go there. Keep the course site on the same domain as the
               website (for example the website at / and QRARG Learn at /learn/): the two
               share one login through this browser's storage, which only works on one domain.
  coursesPath  The website's own address for the courses. After logging in on the website,
               the visitor comes back through it to the page of QRARG Learn they were on.
*/
window.QRARG_LEARN_CONFIG = {
  siteUrl: '/qrarg/',
  coursesPath: '/qrarg/courses',
};
