// The one file to edit when accounts change.
// signup: the address the email form posts to. Leave it empty to hide the form.
//   Kit:        https://app.kit.com/forms/FORM_ID/subscriptions   field: email_address
//   Buttondown: https://buttondown.com/api/emails/embed-subscribe/USERNAME   field: email
// ways: each line under "Follow". Add Bilibili, Discord and so on here.
const FOLLOW = {
  signup: '',
  field: 'email_address',
  ways: [
    {name: 'itch.io', url: 'https://lunivence.itch.io', en: 'New releases in your itch.io feed', zh: '新作会出现在你的 itch.io 动态里'},
    {name: 'GitHub', url: 'https://github.com/Lunivence', en: 'The code we share in public', zh: '我们公开的代码'},
    {name: 'RSS', url: 'feed.xml', en: 'For your feed reader, no account needed', zh: '用阅读器订阅，无需注册'},
  ],
};
