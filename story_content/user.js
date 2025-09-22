function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5VUiDAbnuhO":
        Script1();
        break;
      case "6WDr8sWmSuW":
        Script2();
        break;
      case "5WyUdAP6rkR":
        Script3();
        break;
      case "6G1goGe6ake":
        Script4();
        break;
      case "5xzbqBvRxB6":
        Script5();
        break;
      case "5c3qBkqHK5H":
        Script6();
        break;
  }
}

function Script1()
{
  if (typeof window.backgroundAudio === 'undefined') {
    window.backgroundAudio = new Audio('musik.mp3'); 
    window.backgroundAudio.loop = true; 
    window.backgroundAudio.play()
        .then(() => console.log("Audio started successfully."))
        .catch(err => console.error("Audio failed to play:", err));
}

}

function Script2()
{
  _g.trigger("volume.changed", Getplayer().GetVar("volume"));
}

function Script3()
{
  if (typeof window.backgroundAudio === 'undefined') {
    window.backgroundAudio = new Audio('musik.mp3'); 
    window.backgroundAudio.loop = true;
    window.backgroundAudio.play()
        .then(() => console.log("Audio restarted successfully."))
        .catch(err => console.error("Audio failed to restart:", err));
}

}

function Script4()
{
  _g.trigger("volume.changed", Getplayer().GetVar("Volume"));
}

function Script5()
{
  if (typeof window.backgroundAudio === 'undefined') {
    window.backgroundAudio = new Audio('musik.mp3');
    window.backgroundAudio.loop = true;
    window.backgroundAudio.play()
        .then(() => console.log("Audio restarted successfully."))
        .catch(err => console.error("Audio failed to restart:", err));
}

}

function Script6()
{
  if (typeof window.backgroundAudio !== 'undefined') {
    window.backgroundAudio.pause();
    window.backgroundAudio.currentTime = 0;
    delete window.backgroundAudio;
    console.log("Audio stopped successfully.");
}

}

