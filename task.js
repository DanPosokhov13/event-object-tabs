const tabWidgets = Array.from(document.querySelectorAll('.tabs'));

tabWidgets.forEach((widget) => {
  const tabs = Array.from(widget.querySelectorAll('.tab'));
  const contents = Array.from(widget.querySelectorAll('.tab__content'));

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const index = tabs.indexOf(tab);

      tabs.forEach((item) => item.classList.remove('tab_active'));
      contents.forEach((item) => item.classList.remove('tab__content_active'));

      tab.classList.add('tab_active');
      contents[index].classList.add('tab__content_active');
    });
  });
});
