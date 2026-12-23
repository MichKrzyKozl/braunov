for(const [id,label] of Object.entries({
 wotum:'Jak przyjęto wynik w PiS?',warunek:'Prezydent zwołuje Kongres Narodu →',zaproszenie:'Co proponuje Braun?',
 izba:'Poznajmy uchwałę rządu →',porzadek:'Jak odpowie Nawrocki?',odpowiedzPalacu:'Rozpatrzmy prośbę miast →',
 kolejarze:'Wyniki wyborów w Gdańsku →',kongres:'Stanowisko prezydenta →',majPalac:'Sprawdźmy pełnomocnictwa →'
}))scene(id).next=label;
