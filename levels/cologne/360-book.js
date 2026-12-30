// ---- the book of the level ----
const PAGES = [
  ['Of Useless Books','The first fool aboard owns shelves of books and reads none of them. He dusts them and calls it learning.'],
  ['Of Gamblers','The dice-fool stakes house and honour on a throw, and when he loses he blames the dice.'],
  ['Of Attention to the Stars','The star-fool reads every birth and journey in the sky, and claims to know what belongs to God alone.'],
  ['Of Usury','The lender grows fat on his neighbour\'s need and calls it prudence.'],
  ['Of Quacks','The quack carries one salve for every sickness, and buries his mistakes.'],
  ['The Ship of Cockaigne','A ship of idlers sets out for a land where roast pigeons fly into the mouth. It has no pilot and never arrives.'],
  ['Of Noise in Church','Some bring hawks, hounds and gossip to Mass, and wonder that they leave no better than they came.'],
  ['Of Useless Studies','Students run from school to school and come home knowing less, with emptier purses.'],
  ['Of Blowing into Ears','The whisperer carries tales to the powerful. He ruins the innocent and is thanked for it.'],
  ['The Wise Man','The last leaf praises the man who knows himself a fool. Printed at Basel, 1494. By Sebastian Brant, doctor of both laws.']
];
const got = new Array(10).fill(false);
Hand.cap.narrenschiff = n => PAGES[n - 1] && PAGES[n - 1][0];   // the bound book's leaves carry the same titles (brief X-01 stage D)
const pageCount = () => got.filter(Boolean).length;
const bookReady = () => pageCount() === 10 && !bookDone;
function addPage(i){
  if(got[i]) return; got[i] = true; const n = pageCount();
  lore('Ship of Fools', PAGES[i][0], PAGES[i][1], 10);
  $('pg').textContent = 'The Ship of Fools — ' + n + ' of 10 pages';
  if(n === 1){ showPlate('shipcut'); plateT = setTimeout(() => { if(!(dlg.lines && dlg.plate)) hidePlate(); }, 5200); }
  toast(n < 10 ? `Page ${n} of 10 — ${PAGES[i][0]}` : 'All ten pages. The Abbot would know this book.', 2800);
}
function pagePickup(pk, x, z, i){
  const m = new THREE.Mesh(new THREE.PlaneGeometry(.34,.46), new THREE.MeshBasicMaterial({color:0xfff2c8, side:THREE.DoubleSide}));
  m.position.set(x,1.1,z); m.userData.y = 1.1; places[pk].group.add(m); marks.push(m);
  interactables.push({ place:pk, pos:new THREE.Vector3(x,0,z), r:1.8, on:() => !got[i], label:() => 'Take the loose page', act(){ m.visible = false; addPage(i); } });
}
pagePickup('town', 30.4, 58.4, 5); pagePickup('cathedral', CX+8.6, -8, 6); pagePickup('lodging', LX+2.6, -3.3, 7); pagePickup('crypt', KX-4, .9, 8); pagePickup('town', 36.4, 16.6, 9);

function discussBook(){
  const A = 'Abbot Trithemius', fail = () => say('book-01', [[A,'No. You have carried the pages without reading them, which makes you Brant\'s first fool. Read them again and come back.']]);
  say('book-02', [[A,'Brant\'s Narrenschiff. All ten leaves, and in order. I knew the man at Basel. Sit. Let me see whether you have read it or merely collected it.','shipcut']], () =>
    ask(A, 'Which fool does Brant put first aboard his ship?', ['The gambler who blames his dice','The man with many books who reads none','The whisperer who carries tales'], a => a !== 1 ? fail() :
    ask(A, 'And what is the star-fool\'s offence?', ['He claims to know what belongs to God alone','He charges too much for a horoscope','He sleeps through the day'], b => b !== 0 ? fail() :
    ask(A, 'Last. What was Brant himself, before he was a poet?', ['A printer\'s apprentice','A Dominican friar','A doctor of both laws'], c => c !== 2 ? fail() :
      say('book-03', [[A,'A lawyer who wrote down every folly he saw and put his own name to it. There are worse models for you, Heinrich.'],
           [AG,'He put the scholar first in the ship.'],
           [A,'So that none of us could laugh from the shore. Take it. Bind it. Keep it where you work. And read it again when you are my age.']],
        () => { bookDone = true; shelfBook.visible = true; player.maxHp += 15; player.hp = player.maxHp; gainXp(120);
          $('pg').textContent = 'The Ship of Fools — bound'; lore('Letters','The Ship of Fools, bound','Sebastian Brant\'s satire, read and understood. It stands on the shelf in your garret.',0);
          toast('Artifact: The Ship of Fools — your wits and your health are the better for it', 3600); })))));
}

