// The guide prepares a draft locally. Only the visitor can send it.
const field = (id) => document.getElementById(id);
const fieldValue = (id) => field(id).value.trim();
const selectedAccountType = () => document.querySelector('input[name="existingAccount"]:checked').value;
const messageBox = field('generatedMessage');
const copyStatus = field('copyFeedback');
const copySuccess = copyStatus.textContent.trim();
let feedbackTimer;

        function updateGeneratedMessage() {
            const accountType = selectedAccountType();
            const fullName = fieldValue('fullName');
            const address = fieldValue('address');
            const taxId = fieldValue('taxId');
            const shares = fieldValue('shares');
            const rplNumber = fieldValue('rplNumber');

            let message = `Dear Broker Team,

I would like to request a Direct Registration (DRS) transfer of my CURR shares to Continental Stock Transfer & Trust, the company's official transfer agent.

My details are as follows:
Full Legal Name: ${fullName || '________________'}
Residential Address: ${address || '________________'}
Tax / Document ID: ${taxId || '________________'}
Number of CURR Shares to Transfer: ${shares || '________________'}`;

            if (accountType === 'yes') {
                message += `
Continental Account Number (RPL): ${rplNumber || '________________'}`;
            }

            message += `

CURR Transfer and Contact Details:
DRS Transfer Reference Code: 7808
Contact Person: Mr. Alwyn Burton
Phone: +1 212 847 3260
Contact Email: aburton@continentalstock.com; transfer@continentalstock.com

Please let me know if you need any additional information to complete this transfer.

Thank you.`;

            messageBox.value = message;
        }

function updateAccountFields() {
  const existing = selectedAccountType() === 'yes';
  field('rplWrapper').classList.toggle('hidden-section', !existing);
  field('existingUserNote').classList.toggle('hidden-section', !existing);
  if (!existing) field('rplNumber').value = '';
  updateGeneratedMessage();
}

function showCopyFeedback(message) {
  clearTimeout(feedbackTimer);
  copyStatus.textContent = message;
  copyStatus.dataset.visible = '';
  feedbackTimer = setTimeout(() => delete copyStatus.dataset.visible, 2500);
}

field('copyMessage').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(messageBox.value);
    showCopyFeedback(copySuccess);
  } catch {
    messageBox.focus();
    messageBox.select();
    showCopyFeedback(copyStatus.dataset.copyError);
  }
});

field('emailBroker').addEventListener('click', () => {
  const subject = encodeURIComponent('DRS Transfer Request for CURR Shares');
  const body = encodeURIComponent(messageBox.value);
  window.location.href = `mailto:?subject=${subject}&body=${body}`;
});

const taxInfo = field('taxInfoWrap');
const taxButton = field('taxInfoBtn');
function showTaxInfo(open) {
  taxInfo.classList.toggle('open', open);
  taxButton.setAttribute('aria-expanded', String(open));
}

taxButton.addEventListener('click', (event) => {
  event.preventDefault();
  showTaxInfo(!taxInfo.classList.contains('open'));
});
document.addEventListener('click', (event) => {
  if (!taxInfo.contains(event.target)) showTaxInfo(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') showTaxInfo(false);
});

for (const radio of document.querySelectorAll('input[name="existingAccount"]')) {
  radio.addEventListener('change', updateAccountFields);
}
for (const id of ['fullName', 'address', 'taxId', 'shares', 'rplNumber']) {
  field(id).addEventListener('input', updateGeneratedMessage);
}
updateAccountFields();
