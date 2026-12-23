// Zachowaj stare polecenie budowy i interfejs testów IX.
const {build,assemble}=require('../Projekt/buduj.cjs');
if(require.main===module)build();
else module.exports=assemble().game;
