// Rubriques intégrées au Kit 3S : données dans le navigateur (synchronisées par le Kit 3S) ; défis partagés dans la base du Kit 3S.
(function(){
  var S = window.SUIVITRI_CONFIG || {}, ok = S.supabaseUrl && S.supabaseKey && !/VOTRE/.test(S.supabaseUrl);
  var u = (new URLSearchParams(location.search).get('u') || 'local').replace(/[^A-Za-z0-9]/g, '').slice(0, 32);
  window.OISCL_CONFIG = {mode: 'local', client: 'u' + u, clients: {}, defis: ok ? ['cc2s', 'inter'].map(function(t){ return {key: t, type: t, url: S.supabaseUrl, anonKey: S.supabaseKey}; }) : []};
})();
