(function () {
  var USER_KEY = 'powergym_user';

  function getUser() {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY));
    } catch (error) {
      return null;
    }
  }

  function setUser(user) {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }

  window.PowerGymAuth = { getUser: getUser, setUser: setUser };
})();
