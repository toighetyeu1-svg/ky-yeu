// MỞ PHONG BÌ
const overlay=document.getElementById('letterOverlay');
const envelope=document.getElementById('envelope');
function revealLetter(){envelope.classList.add('open');setTimeout(()=>overlay.classList.add('closed'),1500)}
document.getElementById('openLetter').addEventListener('click',()=>{overlay.classList.remove('closed');envelope.classList.remove('open')});
envelope.addEventListener('click',revealLetter);
document.getElementById('closeLetter').addEventListener('click',()=>overlay.classList.add('closed'));

// HIỆU ỨNG HIỆN DẦN KHI CUỘN
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// ĐỔI NGÀY Ở ĐÂY: năm-tháng-ngày giờ:phút:giây + múi giờ Việt Nam
const eventDate=new Date('2027-05-20T08:00:00+07:00');
function updateCountdown(){
  const diff=Math.max(0,eventDate.getTime()-Date.now());
  const values=[Math.floor(diff/86400000),Math.floor(diff%86400000/3600000),Math.floor(diff%3600000/60000),Math.floor(diff%60000/1000)];
  document.querySelectorAll('#countdown b').forEach((el,i)=>el.textContent=String(values[i]).padStart(i===0?3:2,'0'));
}
updateCountdown();setInterval(updateCountdown,1000);

// FORM RSVP DEMO: chưa lưu dữ liệu lên mạng
document.getElementById('rsvpForm').addEventListener('submit',event=>{
  event.preventDefault();
  const name=document.getElementById('guestName').value.trim();
  const answer=document.getElementById('attendance').value;
  document.getElementById('formNote').textContent=`Cảm ơn ${name}! Tụi mình đã ghi nhận: ${answer} ♡ (Bản demo chưa gửi dữ liệu lên máy chủ.)`;
  event.target.reset();
});

// NHẠC: đặt file mp3 của bạn vào thư mục assets và đặt tên music.mp3
const music=document.getElementById('bgMusic');
const musicButton=document.getElementById('musicButton');
let isPlaying=false;
musicButton.addEventListener('click',async()=>{
  if(!isPlaying){
    try{await music.play();isPlaying=true;musicButton.innerHTML='♫ <span>MUSIC ON</span>';}
    catch(error){musicButton.innerHTML='♫ <span>KIỂM TRA FILE MP3</span>';}
  }else{music.pause();isPlaying=false;musicButton.innerHTML='♫ <span>TURN MUSIC ON</span>';}
});
