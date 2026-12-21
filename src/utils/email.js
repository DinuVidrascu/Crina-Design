export const EMAIL = 'crinavidrascu1907@gmail.com';

// Phones open their mail app, because Gmail's web compose page works poorly there.
// Computers open Gmail in the browser, since many have no mail program set up.
export const usesMailApp = () => window.matchMedia('(pointer: coarse)').matches;

// Address of a new email to Crina, with optional subject and text
export const composeUrl = ({ subject = '', body = '' } = {}) => {
  const su = encodeURIComponent(subject);
  const text = encodeURIComponent(body);
  if (usesMailApp()) {
    const query = [su && `subject=${su}`, text && `body=${text.replace(/%0A/g, '%0D%0A')}`].filter(Boolean).join('&');
    return `mailto:${EMAIL}${query && `?${query}`}`;
  }
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}${su && `&su=${su}`}${text && `&body=${text}`}`;
};
