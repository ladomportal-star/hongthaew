/* ==========================================================================
   English language option.

   The app is written in Lao. When English is chosen, every piece of Lao text the
   page shows (text, placeholders, tooltips, toasts, dialogs, server messages) is
   swapped for its English version from the list below, as soon as it appears.
   Lao runs are matched whole, or split into known phrases; text that is not in
   the list (tenant names, notes) is left as it is.

   To add a translation: add "Lao text": "English" to EN below. The choice is kept
   on this device (localStorage "hongthaew_lang").
   ========================================================================== */
const EN = {
  // Long sentences and phrases
  "ລະບົບຈັດການຫ້ອງແຖວ": "Row-house management",
  "ລະບົບຈັດການຫ້ອງແຖວ ແລະ ຊຳລະຄ່າເຊົ່າແຕ່ລະເດືອນ": "Row-house management and monthly rent payments",
  "ສະລິບການຊຳລະ ແລະ ການປ່ຽນແປງໂປຣໄຟລ໌ຈາກຜູ້ເຊົ່າ ຈະສະແດງຢູ່ບ່ອນນີ້ເພື່ອກວດສອບ": "Payment slips and profile changes from tenants will show here for review",
  "ການລຶບຈະລົບຂໍ້ມູນຜູ້ເຊົ່າ ແລະ ປະຫວັດການຊຳລະທັງໝົດ ແລະ ບໍ່ສາມາດກູ້ຄືນໄດ້": "Deleting removes the tenant's details and all payment history, and cannot be undone",
  "ຈະຖືກຍ້າຍໄປລາຍຊື່ຜູ້ເຊົ່າເກົ່າ ແລະ ຫ້ອງຈະກາຍເປັນຫ້ອງຫວ່າງ": "will be moved to the past tenants list and the room will become vacant",
  "ທີ່ແອດມິນບັນທຶກ ຈະຖືກລຶບ ແລະ ບໍ່ຖືກນັບເປັນເງິນທີ່ໄດ້ຮັບ": "recorded by the admin will be deleted and no longer counted as received",
  "ເມື່ອຜູ້ເຊົ່າແກ້ໄຂໂປຣໄຟລ໌ ຈະສະແດງຢູ່ບ່ອນນີ້ເພື່ອກວດສອບ": "When a tenant edits their profile, it will show here for review",
  "ຂໍ້ມູນປັດຈຸບັນຍັງໃຊ້ໄດ້ຈົນກວ່າຈະໄດ້ຮັບການອະນຸມັດ": "Your current details stay in use until the change is approved",
  "ລະບົບຈັດການອາພາດເມັນ ແລະ ການຊຳລະຄ່າເຊົ່າລາຍເດືອນ": "Apartment management and monthly rent payments",
  "ກະລຸນາກວດສອບຂໍ້ມູນແລ້ວລອງໃໝ່ ຫຼື ຕິດຕໍ່ຫ້ອງການ": "Please check the details and try again, or contact the office",
  "ຖ້າອອກຈາກລະບົບດຽວນີ້ ລາຍການເຫຼົ່ານີ້ຈະຫາຍໄປ": "If you log out now, these items will be lost",
  "ເມື່ອຜູ້ເຊົ່າແກ້ໄຂຂໍ້ມູນ ຈະສະແດງຢູ່ບ່ອນນີ້": "When a tenant edits their details, it will show here",
  "ເມື່ອເຊື່ອມຕໍ່ແລ້ວ ຂໍ້ມູນທັງໝົດຈະເກັບໄວ້ໃນ": "Once connected, all data is kept in",
  "ຜູ້ເຊົ່າຈະເຫັນຂໍ້ຄວາມນີ້ໃນໜ້າຂອງເຂົາເຈົ້າ": "The tenant will see this message on their page",
  "ຂໍ້ມູນທັງໝົດຈະຖືກແທນທີ່ດ້ວຍຂໍ້ມູນຕົວຢ່າງ": "All data will be replaced with sample data",
  "ອະທິບາຍບັນຫາ ແລະ ສິ່ງທີ່ຜູ້ເຊົ່າຕ້ອງເຮັດ": "Explain the problem and what the tenant needs to do",
  "ເດືອນທຳອິດ ຄິດຄ່າເຊົ່າຕາມຈຳນວນມື້ທີ່ພັກ": "First month: charge rent for the days stayed",
  "ສຳລັບເງິນສົດ ຫຼື ໂອນໂດຍບໍ່ໄດ້ສົ່ງສະລິບ": "For cash, or a transfer sent without a slip",
  "ຮູບຖ່າຍ ຫຼື ແຄັບໜ້າຈໍການຊຳລະບິນຂອງທ່ານ": "A photo or screenshot of your payment",
  "ເປີດໄດ້ໄວຈາກໜ້າຈໍໂທລະສັບ ຄືແອັບທົ່ວໄປ": "Opens quickly from your phone's home screen, like any app",
  "ຍັງບໍ່ມີສະລິບຄ່ານ້ຳ ຫຼື ຄ່າໄຟຟ້າ ໃນ": "No water or electricity slips yet in",
  "ສາມາດແກ້ໄຂຂໍ້ມູນເພີ່ມເຕີມໄດ້ພາຍຫຼັງ": "You can edit more details later",
  "ແລະ ຈະບໍ່ຖືກນັບເປັນເງິນທີ່ໄດ້ຮັບອີກ": "and will no longer be counted as received",
  "ຊື່ຜູ້ໃຊ້ ຫຼື ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ": "Wrong username or password",
  "ອັບໂຫຼດສະລິບໂອນເງິນ ຫຼື ໃບຮັບເງິນ": "Upload a transfer slip or receipt",
  "ແລະ ເປີດໄດ້ເຖິງວ່າອິນເຕີເນັດບໍ່ດີ": "and opens even with a poor connection",
  "ເດືອນທຳອິດ ຈ່າຍຄ່າເຊົ່າເຕັມເດືອນ": "First month: full month's rent",
  "ດ້ວຍຂໍ້ມູນທີ່ເກັບໄວ້ໃນເຄື່ອງນີ້": "with the data kept on this device",
  "ກະລຸນາຕັ້ງວັນທີໃນໂທລະສັບໃຫ້ຖືກ": "Please set the correct date on your phone",
  "ການປ່ຽນແປງໂປຣໄຟລ໌ທີ່ຕ້ອງກວດສອບ": "Profile changes to review",
  "ຈະບໍ່ສຳເລັດ ແລະ ຂໍ້ມູນຈະກັບຄືນ": "will fail and the data will come back",
  "ລາຍການຈະຖືກລຶບອອກຈາກປະຫວັດ ແລະ": "The record will be removed from history and",
  "ແລະ ບໍ່ຖືກນັບເປັນເງິນທີ່ໄດ້ຮັບ": "and not counted as received",
  "ກະລຸນາອະນຸມັດ ຫຼື ປະຕິເສດກ່ອນ": "Please approve or reject it first",
  "ກະລຸນາອັບໂຫຼດສະລິບໃໝ່ຂ້າງລຸ່ມ": "Please upload a new slip below",
  "ກະລຸນາແກ້ໄຂແລ້ວສົ່ງໃໝ່ອີກຄັ້ງ": "Please fix it and send again",
  "ຄ່ານ້ຳ ແລະ ຄ່າໄຟຟ້າ ແຕ່ລະຫ້ອງ": "Water and electricity per room",
  "ຫຼື ກົດປຸ່ມຄັດລອກໂຄ້ດຂ້າງລຸ່ມ": "or press the copy code button below",
  "ອັບໂຫຼດຂໍ້ມູນຈາກເຄື່ອງນີ້ຂຶ້ນ": "Upload this device's data to",
  "ກະລຸນາກວດສອບວັນທີ ແລ້ວລອງໃໝ່": "Please check the date and try again",
  "ກະລຸນາອັບໂຫຼດສະລິບທີ່ຊັດກວ່າ": "Please upload a clearer slip",
  "ການປ່ຽນແປງຈະຖືກສົ່ງໃຫ້ແອດມິນ": "Changes will be sent to the admin",
  "ປະຕິເສດ ແລະ ແຈ້ງຜູ້ເຊົ່າແລ້ວ": "Rejected and the tenant was told",
  "ລາຍລະອຽດທີ່ຈະສົ່ງໃຫ້ຜູ້ເຊົ່າ": "Details to send to the tenant",
  "ສະລິບທີ່ລໍຖ້າກວດສອບຍັງບໍ່ນັບ": "Slips waiting for review are not counted yet",
  "ແຕະຮູບເພື່ອອັບໂຫຼດຮູບໂປຣໄຟລ໌": "Tap the picture to upload a profile photo",
  "ກະລຸນາໃສ່ຄ່າເຊົ່າທີ່ຖືກຕ້ອງ": "Please enter a valid rent",
  "ການກະທຳນີ້ບໍ່ສາມາດກູ້ຄືນໄດ້": "This cannot be undone",
  "ການປ່ຽນແປງໂປຣໄຟລ໌ຖືກປະຕິເສດ": "Profile change rejected",
  "ທຸກຄົນຕ້ອງເຂົ້າສູ່ລະບົບຜ່ານ": "Everyone must log in through the",
  "ລະຫັດຜ່ານປັດຈຸບັນບໍ່ຖືກຕ້ອງ": "Current password is wrong",
  "ລະຫັດຜ່ານໃໝ່ທັງສອງບໍ່ກົງກັນ": "The two new passwords do not match",
  "ແຕະເພື່ອອັບໂຫຼດສະລິບການຊຳລະ": "Tap to upload your payment slip",
  "ໂປຣໄຟລ໌ຂອງທ່ານຖືກອັບເດດແລ້ວ": "Your profile has been updated",
  "ກວດສອບອິນເຕີເນັດແລ້ວລອງໃໝ່": "Check the internet and try again",
  "ລະຫັດຜ່ານໃໝ່ຕ້ອງມີຢ່າງໜ້ອຍ": "New password must have at least",
  "ສະລິບຜິດເດືອນ ຫຼື ສະລິບຊ້ຳ": "Wrong month or duplicate slip",
  "ແຕະເດືອນເພື່ອເບິ່ງລາຍລະອຽດ": "Tap a month to see details",
  "ກະລຸນາປ່ຽນລະຫັດຜ່ານແອດມິນ": "Please change the admin password",
  "ປະເພດນີ້ຈ່າຍລ່ວງໜ້າບໍ່ໄດ້": "This type cannot be paid ahead",
  "ອັບໂຫຼດຂໍ້ມູນຈາກເຄື່ອງນີ້": "Upload data from this device",
  "ເວລາໃນເຄື່ອງນີ້ບໍ່ຖືກຕ້ອງ": "time on this device is wrong",
  "ຍັງໃຊ້ລະຫັດຜ່ານເລີ່ມຕົ້ນ": "Still using the default password",
  "ບໍ່ມີການປ່ຽນແປງທີ່ຈະສົ່ງ": "No changes to send",
  "ປະຕິເສດການປ່ຽນແປງໂປຣໄຟລ໌": "Reject profile change",
  "ລາຍການທີ່ຍັງບໍ່ໄດ້ສົ່ງໄປ": "items not yet sent to",
  "ລຶບລາຍການນີ້ອອກຈາກປະຫວັດ": "Delete this record from history",
  "ວັນທີໃນໂທລະສັບບໍ່ຖືກຕ້ອງ": "The date on your phone is wrong",
  "ສະລິບນີ້ຍັງບໍ່ໄດ້ອະນຸມັດ": "This slip has not been approved",
  "ຮູບບໍ່ຊັດ ຫຼື ບໍ່ເໝາະສົມ": "Photo unclear or unsuitable",
  "ແອັບໃຊ້ເວລາຂອງເຊີບເວີແທນ": "The app uses the server's time instead",
  "ກະລຸນາເລືອກປະເພດການຊຳລະ": "Please choose a payment type",
  "ການປ່ຽນແປງໄດ້ຮັບອະນຸມັດ": "Change approved",
  "ຈະສົ່ງເມື່ອມີອິນເຕີເນັດ": "will send when online",
  "ຊື່ຜູ້ໃຊ້ຕ້ອງມີຢ່າງໜ້ອຍ": "Username must have at least",
  "ສີ່ຫຼ່ຽມມີລູກສອນຊີ້ຂຶ້ນ": "square with an up arrow",
  "ສົ່ງຮູບເພື່ອອະນຸມັດແລ້ວ": "Photo sent for approval",
  "ແກ້ໄດ້ຖ້າຜູ້ເຊົ່າໃສ່ຜິດ": "can be fixed if the tenant entered it wrong",
  "ແອດມິນຍັງບໍ່ໄດ້ກຳນົດຍອດ": "The admin has not set the amount yet",
  "ກະລຸນາເຂົ້າສູ່ລະບົບໃໝ່": "Please log in again",
  "ກະລຸນາໃຊ້ລະຫັດຜ່ານອື່ນ": "Please use a different password",
  "ຍອດທີ່ຕ້ອງຈ່າຍເດືອນນີ້": "Amount due this month",
  "ລະຫັດຜ່ານແອດມິນບໍ່ປ່ຽນ": "The admin password does not change",
  "ສະລິບບໍ່ຊັດ ອ່ານບໍ່ໄດ້": "Slip unclear, cannot read it",
  "ເຂົ້າສູ່ລະບົບບໍ່ສຳເລັດ": "Login failed",
  "ເລກບັດບໍ່ກົງກັບເອກະສານ": "ID number does not match the document",
  "ຍັງບໍ່ມີປະຫວັດການຊຳລະ": "No payment history yet",
  "ຍົກເລີກການອະນຸມັດແລ້ວ": "Approval undone",
  "ປັບຂະໜາດໃຫ້ອັດຕະໂນມັດ": "Resized automatically",
  "ສະຖານະການຊຳລະຄ່າເຊົ່າ": "Rent payment status",
  "ສະລິບນີ້ຖືກກວດສອບແລ້ວ": "This slip has already been reviewed",
  "ຫ້ອງນີ້ມີຜູ້ເຊົ່າແລ້ວ": "This room already has a tenant",
  "ຄຳຂໍນີ້ຖືກກວດສອບແລ້ວ": "This request has already been reviewed",
  "ບໍ່ພົບເງິນເຂົ້າບັນຊີ": "Money not found in the account",
  "ມາວາງໃສ່ຊ່ອງຂ້າງເທິງ": "and paste it in the box above",
  "ລະບົບຈັດການອາພາດເມັນ": "Apartment management",
  "ສະເພາະທີ່ອະນຸມັດແລ້ວ": "approved only",
  "ສົ່ງສະລິບການຊຳລະແລ້ວ": "Payment slip sent",
  "ສົ່ງເພື່ອອະນຸມັດແລ້ວ": "Sent for approval",
  "ຫ້ອງນີ້ບໍ່ມີຜູ້ເຊົ່າ": "This room has no tenant",
  "ແຕະຫ້ອງທີ່ຕ້ອງການລຶບ": "tap the room to delete",
  "ແຕະເພື່ອເລືອກຮູບອື່ນ": "Tap to choose another photo",
  "ກະລຸນາຕິດຕໍ່ຫ້ອງການ": "Please contact the office",
  "ກະລຸນາເຂົ້າສູ່ລະບົບ": "Please log in",
  "ຈຳນວນຫ້ອງທີ່ຈະເພີ່ມ": "Number of rooms to add",
  "ຍອດຕ້ອງຈ່າຍເດືອນນີ້": "Due this month",
  "ຍົກເລີກການເຊື່ອມຕໍ່": "Disconnect",
  "ຕິດຕັ້ງແອັບ ຫ້ອງແຖວ": "Install the Hong Thaew app",
  "ຕິດຕັ້ງແອັບໃສ່ໜ້າຈໍ": "Install app on home screen",
  "ບັນທຶກລ່ວງໜ້າໄດ້ພຽງ": "You can record ahead only",
  "ປະຕິເສດສະລິບການຊຳລະ": "Reject payment slip",
  "ປ່ຽນລະຫັດຜ່ານແອດມິນ": "Change admin password",
  "ເຂົ້າສູ່ລະບົບແອດມິນ": "log in as admin",
  "ເພີ່ມຜູ້ເຊົ່າໃນຫ້ອງ": "Add a tenant to room",
  "ກະລຸນາໃສ່ຈຳນວນເງິນ": "Please enter the amount for",
  "ກະລຸນາໃສ່ຊື່ຜູ້ໃຊ້": "Please enter the username",
  "ກຳລັງເຂົ້າສູ່ລະບົບ": "Logging in",
  "ຊື່ຜູ້ໂອນບໍ່ກົງກັນ": "Sender name does not match",
  "ຍັງບໍ່ໄດ້ເຊື່ອມຕໍ່": "Not connected",
  "ຍັງເປັນເວີຊັນເກົ່າ": "is still an old version",
  "ທຸກຫ້ອງຊຳລະຄົບແລ້ວ": "Every room has paid",
  "ປ່ຽນລະຫັດຜ່ານທັນທີ": "change the password at once",
  "ຢືນຢັນລະຫັດຜ່ານໃໝ່": "Confirm new password",
  "ຣີເຊັດຂໍ້ມູນທົດລອງ": "Reset demo data",
  "ລຶບລາຍການທີ່ບັນທຶກ": "Delete the recorded payment",
  "ລໍຖ້າກວດສອບຢູ່ແລ້ວ": "already waiting for review",
  "ລໍຖ້າແອດມິນອະນຸມັດ": "Waiting for admin approval",
  "ແທນທີ່ ແລະ ອັບໂຫຼດ": "Replace and upload",
  "ຈະຢູ່ໜ້າຈໍຂອງທ່ານ": "will be on your home screen",
  "ຈ່າຍລ່ວງໜ້າໄດ້ພຽງ": "You can pay ahead only",
  "ຍອດເງິນບໍ່ຖືກຕ້ອງ": "Wrong amount",
  "ຍົກເລີກການອະນຸມັດ": "Undo approval",
  "ບັນທຶກການຊຳລະແລ້ວ": "Payment recorded",
  "ບໍ່ພົບຫ້ອງຂອງທ່ານ": "Your room was not found",
  "ບໍ່ມີຄຳຂໍທີ່ລໍຖ້າ": "No waiting requests",
  "ປ່ຽນລະຫັດຜ່ານແລ້ວ": "Password changed",
  "ມີການປ່ຽນແປງລໍຖ້າ": "change waiting",
  "ຢືນຢັນການຊຳລະແລ້ວ": "Payment confirmed",
  "ລະຫັດຜ່ານປັດຈຸບັນ": "Current password",
  "ລາຍການລໍຖ້າກວດສອບ": "items waiting for review",
  "ຫ້ອງທີ່ມີຜູ້ເຊົ່າ": "Occupied rooms",
  "ຫ້ອງນີ້ມີຜູ້ເຊົ່າ": "This room has a tenant",
  "ອອກ ແລະ ລຶບລາຍການ": "Log out and delete them",
  "ອັບໂຫຼດຂໍ້ມູນແລ້ວ": "Data uploaded",
  "ອັບໂຫຼດຮູບໂປຣໄຟລ໌": "Upload profile photo",
  "ເພີ່ມໃສ່ໜ້າຈໍຫຼັກ": "Add to Home Screen",
  "ເລກຫ້ອງບໍ່ຖືກຕ້ອງ": "Invalid room number",
  "ແຕະຫ້ອງເພື່ອແກ້ໄຂ": "Tap a room to edit",
  "ແຕະເພື່ອເບິ່ງກຣາຟ": "Tap to see the chart",
  "ໂອນຈາກບັນຊີພໍ່ແມ່": "transfer from a parent's account",
  "ກະລຸນາອັບໂຫຼດຮູບ": "Please upload a photo",
  "ກະລຸນາໃສ່ເລກຫ້ອງ": "Please enter the room number",
  "ຂໍ້ມູນບໍ່ຖືກຕ້ອງ": "Invalid data",
  "ຄຳສັ່ງບໍ່ຖືກຕ້ອງ": "Invalid command",
  "ຄ່າເຊົ່າລາຍເດືອນ": "Monthly rent",
  "ຊຳລະຄ່າເຊົ່າແລ້ວ": "Rent paid",
  "ຊື່ ແລະ ນາມສະກຸນ": "Full name",
  "ຍັງບໍ່ມີຜູ້ເຊົ່າ": "No tenant yet",
  "ປະຕິເສດ ແລະ ສົ່ງ": "Reject and send",
  "ຜູ້ຕິດຕໍ່ສຸກເສີນ": "Emergency contact",
  "ລາຍຮັບແຕ່ລະເດືອນ": "Income by month",
  "ວັນເລີ່ມເຂົ້າພັກ": "Move-in date",
  "ສະລິບການຊຳລະເງິນ": "Payment slip",
  "ສະແດງເປັນຕາຕະລາງ": "Show as a table",
  "ສົ່ງສະລິບການຊຳລະ": "Send payment slip",
  "ສົ່ງເພື່ອອະນຸມັດ": "Send for approval",
  "ຫ້ອງຈ່າຍຄ່າເຊົ່າ": "Rooms paid rent",
  "ເດືອນນີ້ຊຳລະແລ້ວ": "already paid this month",
  "ແຕະເພື່ອເບິ່ງຮູບ": "Tap to see the photo",
  "ກະລຸນາເລືອກຫ້ອງ": "Please choose a room",
  "ກະລຸນາໃສ່ເຫດຜົນ": "Please enter a reason",
  "ການຊຳລະລາຍເດືອນ": "Monthly payment",
  "ຈຳນວນເງິນຕາມບິນ": "Amount on the bill",
  "ຈ່າຍໃຫ້ພະນັກງານ": "paid to staff",
  "ຕິດຕັ້ງແອັບແລ້ວ": "App installed",
  "ທຸກຫ້ອງຊຳລະແລ້ວ": "Every room has paid",
  "ບໍ່ມີອິນເຕີເນັດ": "no internet",
  "ລາຍການລໍຖ້າສົ່ງ": "items waiting to send",
  "ລໍຖ້າການອະນຸມັດ": "Waiting for approval",
  "ຫຼື ລໍຖ້າກວດສອບ": "or waiting for review",
  "ເຊັ່ນ ລຶບລາຍການ": "such as deleting records",
  "ເຊື່ອມຕໍ່ບໍ່ໄດ້": "Cannot connect",
  "ເດືອນບໍ່ຖືກຕ້ອງ": "Invalid month",
  "ເບີໂທບໍ່ຖືກຕ້ອງ": "Invalid phone number",
  "ເລືອກເຫດຜົນດ່ວນ": "Quick reasons",
  "ເລືອກໄດ້ຫຼາຍອັນ": "choose one or more",
  "ເຫດຜົນຈາກແອດມິນ": "Reason from the admin",
  "ແຜງຄວບຄຸມແອດມິນ": "Admin dashboard",
  "ແອດມິນເທົ່ານັ້ນ": "admin only",
  "ກະລຸນາຊິ້ງກ່ອນ": "Please sync first",
  "ກະລຸນາເປີດໄຟລ໌": "Please open the file",
  "ຈ່າຍສຳລັບເດືອນ": "Pay for month",
  "ຍັງບໍ່ມີຂໍ້ມູນ": "No data yet",
  "ຍ້າຍອອກຈາກຫ້ອງ": "Move out of room",
  "ຕິດຕັ້ງແອັບໃສ່": "Install the app on",
  "ບໍ່ຖືກຕ້ອງ ຫຼື": "is wrong, or",
  "ມັດຈຳທີ່ຮັບໄວ້": "deposit received",
  "ວັນເດືອນປີເກີດ": "Date of birth",
  "ວາງໂຄ້ດຈາກໄຟລ໌": "Paste the code from the file",
  "ໃຊ້ເລກຫ້ອງ ແລະ": "Use the room number and",
  "ກວດສອບໝົດແລ້ວ": "All reviewed",
  "ຍັງບໍ່ໄດ້ຊຳລະ": "Not paid",
  "ບັນທຶກການຊຳລະ": "Record payment",
  "ບັນທຶກໄວ້ແລ້ວ": "Saved",
  "ປະຫວັດການຊຳລະ": "Payment history",
  "ປ່ຽນລະຫັດຜ່ານ": "Change password",
  "ຜູ້ເຊົ່າເກົ່າ": "Past tenants",
  "ຢືນຢັນການຊຳລະ": "Confirm payment",
  "ລຶບລາຍການແລ້ວ": "Record deleted",
  "ຮູບບໍ່ຖືກຕ້ອງ": "Invalid photo",
  "ເຂົ້າສູ່ລະບົບ": "Log in",
  "ເຊື່ອມຕໍ່ແລ້ວ": "Connected",
  "ເປີດເວັບນີ້ໃນ": "Open this website in",
  "ເພີ່ມຜູ້ເຊົ່າ": "Add tenant",
  "ເລກບັດປະຊາຊົນ": "ID card number",
  "ເລກມິເຕີໄຟຟ້າ": "Electricity meter number",
  "ແກ້ໄຂຜູ້ເຊົ່າ": "Edit tenant",
  "ກະລຸນາວາງໂຄດ": "Please paste the code",
  "ກະລຸນາໃສ່ຊື່": "Please enter the name",
  "ກູ້ຄືນບໍ່ໄດ້": "This cannot be undone",
  "ຄັດລອກບໍ່ໄດ້": "Could not copy",
  "ຄືນເງິນມັດຈຳ": "Deposit refund",
  "ຄ່າຂີ້ເຫຍື້ອ": "Garbage",
  "ຍັງບໍ່ມີຫ້ອງ": "No rooms yet",
  "ທີ່ແອດມິນໃຫ້": "the admin gave you",
  "ບໍ່ພົບລາຍການ": "Record not found",
  "ປະເພດການຊຳລະ": "Payment type",
  "ລວມທັງໝົດ ປີ": "Total for year",
  "ລະຫັດຜ່ານໃໝ່": "New password",
  "ລຶບລາຍການນີ້": "Delete this record",
  "ລໍຖ້າອະນຸມັດ": "waiting for approval",
  "ສະຫຼັບບົດບາດ": "Switch role",
  "ຫັກຄ່າເສຍຫາຍ": "deducted for damage",
  "ຫ້ອງນີ້ຫວ່າງ": "This room is vacant",
  "ຮູບໃບຮັບເງິນ": "Receipt photo",
  "ເລກຕໍ່ເນື່ອງ": "numbered in order",
  "ແກ້ໄຂໂປຣໄຟລ໌": "Edit profile",
  "ແຕະເພື່ອປ່ຽນ": "Tap to change",
  "ແອດມິນບັນທຶກ": "Recorded by admin",
  "ໃຜກໍເຂົ້າໄດ້": "anyone can get in",
  "ໜັງສືຜ່ານແດນ": "passport",
  "ກຳລັງກວດສອບ": "Under review",
  "ກຳລັງບັນທຶກ": "Saving",
  "ຄຳຂໍຫຼ້າສຸດ": "Latest request",
  "ຈະກັບໄປເປັນ": "will go back to",
  "ບໍ່ພົບສະລິບ": "Slip not found",
  "ລໍຖ້າກວດສອບ": "waiting for review",
  "ວັນເຂົ້າພັກ": "Move-in date",
  "ວິທີຕັ້ງຄ່າ": "How to set up",
  "ອອກຈາກລະບົບ": "Log out",
  "ອະນຸມັດແລ້ວ": "Approved",
  "ເຂົ້າໃຈແລ້ວ": "Got it",
  "ເລກຫ້ອງ ຫຼື": "Room number or",
  "ໃຊ້ຄ່າເຊົ່າ": "use the rent",
  "ການອະນຸມັດ": "Approvals",
  "ຄັດລອກແລ້ວ": "Copied",
  "ຄັດລອກໂຄ້ດ": "Copy code",
  "ຈັດການຫ້ອງ": "Manage rooms",
  "ຊິ້ງດຽວນີ້": "Sync now",
  "ຊິ້ງຜິດພາດ": "Sync error",
  "ຍັງບໍ່ຈ່າຍ": "Unpaid",
  "ຖືກປະຕິເສດ": "rejected",
  "ບັນທຶກເປັນ": "Saved as",
  "ບໍ່ຖືກຕ້ອງ": "is wrong",
  "ບໍ່ພົບຫ້ອງ": "Room not found",
  "ບໍ່ມີສະລິບ": "no slip",
  "ບໍ່ມີເບີໂທ": "No phone number",
  "ມີຜູ້ເຊົ່າ": "occupied",
  "ຣີເຊັດແລ້ວ": "Reset done",
  "ລຶບຫ້ອງນີ້": "Delete this room",
  "ຫວ່າງເປົ່າ": "empty",
  "ຫ້ອງທັງໝົດ": "All rooms",
  "ອັບເດດຫ້ອງ": "Updated room",
  "ອັບໂຫຼດຮູບ": "Upload photo",
  "ຮັບເງິນແບບ": "Received by",
  "ເພື່ອເລີ່ມ": "to start",
  "ເລືອກເດືອນ": "Choose month",
  "ກອບສີສົ້ມ": "orange border",
  "ກຳລັງຊິ້ງ": "Syncing",
  "ກຳລັງໂຫຼດ": "Loading",
  "ຄັ້ງທຳອິດ": "first time",
  "ຈາກທັງໝົດ": "of",
  "ຈຳນວນເງິນ": "Amount",
  "ຊື່ຜູ້ໃຊ້": "Username",
  "ຕົວອັກສອນ": "characters",
  "ບາງຄຳສັ່ງ": "Some actions",
  "ບໍ່ບັງຄັບ": "optional",
  "ບໍ່ສຳເລັດ": "Failed",
  "ພັກມາແລ້ວ": "stayed",
  "ມີຮູບແລ້ວ": "Photo added",
  "ລະຫັດຜ່ານ": "Password",
  "ລໍຖ້າສົ່ງ": "waiting to send",
  "ສົ່ງເມື່ອ": "Sent",
  "ຫວ່າງແລ້ວ": "is now vacant",
  "ຫ້ອງທຳອິດ": "first room",
  "ຫ້ອງຫວ່າງ": "Vacant rooms",
  "ເງິນມັດຈຳ": "Deposit",
  "ເຊື່ອມຕໍ່": "Connect",
  "ເບິ່ງກຣາຟ": "See chart",
  "ເພີ່ມຫ້ອງ": "Add room",
  "ເລກບິນນ້ຳ": "Water bill number",
  "ເລືອກຫ້ອງ": "Choose room",
  "ແກ້ໄຂຫ້ອງ": "Edit room",
  "ຄ່າເຊົ່າ": "Rent",
  "ຄ່າໄຟຟ້າ": "Electricity",
  "ຊຳລະແລ້ວ": "Paid",
  "ຕອນນີ້ມີ": "There are now",
  "ບໍ່ມີສິດ": "Not allowed",
  "ປ່ອຍວ່າງ": "leave empty",
  "ຜູ້ເຊົ່າ": "Tenant",
  "ຢ່າງໜ້ອຍ": "at least",
  "ລຶບຖາວອນ": "Delete for good",
  "ຫາກໍ່ນີ້": "just now",
  "ຫ້ອງແລ້ວ": "rooms added",
  "ເຂົ້າພັກ": "moved in",
  "ເດືອນນີ້": "This month",
  "ເບິ່ງຕາມ": "View by",
  "ເລືອກຮູບ": "Choose photo",
  "ໃຊ້ເບີໂທ": "use the phone number",
  "ໃໝ່ ແລ້ວ": "again, then",
  "ການຊຳລະ": "Payments",
  "ກົດປຸ່ມ": "Tap the",
  "ກໍລະກົດ": "July",
  "ຂອງທ່ານ": "your",
  "ຄືນແລ້ວ": "refunded",
  "ຍົກເລີກ": "Cancel",
  "ຍ້າຍອອກ": "Move out",
  "ຕັ້ງຄ່າ": "Settings",
  "ຕິດຕັ້ງ": "Install",
  "ບໍ່ປ່ຽນ": "no change",
  "ປະຕິເສດ": "Reject",
  "ປ່ຽນຮູບ": "Change photo",
  "ພາຍຫຼັງ": "Later",
  "ພຶດສະພາ": "May",
  "ມີສະລິບ": "has slip",
  "ມື້ກ່ອນ": "days ago",
  "ລຶບຫ້ອງ": "Delete rooms",
  "ລ່ວງໜ້າ": "Ahead",
  "ວັນເກີດ": "Born",
  "ຫ້ອງແຖວ": "Hong Thaew",
  "ອະນຸມັດ": "Approve",
  "ເງິນສົດ": "Cash",
  "ເລກຫ້ອງ": "Room number",
  "ເລືອກປີ": "Choose year",
  "ແບ່ງປັນ": "Share",
  "ກັບຄືນ": "Back",
  "ຂໍ້ມູນ": "Details",
  "ຄອບຄົວ": "Family",
  "ຄັດລອກ": "Copy",
  "ຄ່ານ້ຳ": "Water",
  "ຕິດຕໍ່": "call",
  "ຕົວເລກ": "digits",
  "ຕ້ອງມີ": "must have",
  "ຖ້າລືມ": "If you forget your",
  "ທັງໝົດ": "all",
  "ທົດລອງ": "Demo",
  "ບັນທຶກ": "Save",
  "ພາບລວມ": "Overview",
  "ມັງກອນ": "January",
  "ມິຖຸນາ": "June",
  "ມີແລ້ວ": "already exists",
  "ຣີເຊັດ": "Reset",
  "ລາຍການ": "items",
  "ສຳເລັດ": "Done",
  "ສີເທົາ": "grey",
  "ສູງສຸດ": "maximum",
  "ອອບລາຍ": "Offline",
  "ຮູບພາບ": "Photo",
  "ເອື້ອຍ": "Sister",
  "ແທນທີ່": "Replace",
  "ແອດມິນ": "Admin",
  "ໂໝດລຶບ": "Delete mode",
  "ໝາຍເຫດ": "Note",
  "ກັນຍາ": "September",
  "ກຸມພາ": "February",
  "ຈະຖືກ": "will be",
  "ຍັງມີ": "There are still",
  "ຖາວອນ": "for good",
  "ທັນທີ": "right away",
  "ທັນວາ": "December",
  "ພະຈິກ": "November",
  "ມັດຈຳ": "Deposit",
  "ລວມປີ": "Year total",
  "ລະຫັດ": "",
  "ລໍຖ້າ": "Waiting",
  "ວັນທີ": "Date",
  "ສະລິບ": "Slip",
  "ສຳລັບ": "for",
  "ສິງຫາ": "August",
  "ສີຂຽວ": "green",
  "ຫວ່າງ": "Vacant",
  "ເຊັ່ນ": "e.g.",
  "ເດືອນ": "Month",
  "ເບີໂທ": "Phone",
  "ເພີ່ມ": "Add",
  "ເລືອກ": "Choose",
  "ໄອຄອນ": "the icon",
  "ກ່ອນ": "ago",
  "ຊັ້ນ": "Floor",
  "ຕຸລາ": "October",
  "ມີນາ": "March",
  "ຫ້ອງ": "Room",
  "ເປີດ": "Open",
  "ເມສາ": "April",
  "ແລ້ວ": "done",
  "ກີບ": "kip",
  "ກົດ": "Tap",
  "ຈາກ": "from",
  "ຕົວ": "characters",
  "ປິດ": "Close",
  "ມື້": "days",
  "ຢູ່": "",
  "ລວມ": "Total",
  "ລົບ": "Remove",
  "ແທນ": "instead of",
  "ໂອນ": "Transfer",
  "ໃໝ່": "new",
  "ຊມ": "h",
  "ປີ": "Year",
  "ໃນ": "in",
  // Pieces that are joined to other words at run time
  "ແລະ": "and",
  "ຫຼື": "or"
};

const LANG_KEY = "hongthaew_lang";
let uiLang = (() => {
  try {
    return localStorage.getItem(LANG_KEY) === "en" ? "en" : "lo";
  } catch (e) {
    return "lo";
  }
})();

const LAO_RUN = /[຀-໿](?:[຀-໿ ]*[຀-໿])?/g;
const EN_MAX = Math.max(...Object.keys(EN).map(k => k.length));

// Splits a run of Lao text into known phrases (fewest pieces wins); null if any part
// is unknown, so names and notes are never half-translated.
function segLao(run) {
  const n = run.length;
  const best = new Array(n + 1).fill(null);
  best[0] = [];
  for (let i = 0; i < n; i++) {
    if (!best[i]) continue;
    if (run[i] === " ") {
      if (!best[i + 1] || best[i + 1].length > best[i].length) best[i + 1] = best[i];
      continue;
    }
    for (let l = Math.min(EN_MAX, n - i); l >= 1; l--) {
      const k = run.substr(i, l);
      if (!Object.prototype.hasOwnProperty.call(EN, k)) continue;
      const next = best[i].concat(EN[k]);
      if (!best[i + l] || best[i + l].length > next.length) best[i + l] = next;
    }
  }
  return best[n] ? best[n].filter(Boolean).join(" ") : null;
}

function trRun(run) {
  const whole = segLao(run);
  if (whole !== null) return whole;
  // Otherwise word by word, leaving unknown words (e.g. names) as they are.
  return run
    .split(" ")
    .map(w => (w ? segLao(w) || w : w))
    .join(" ");
}

function trText(s) {
  if (!s || !/[຀-໿]/.test(s)) return s;
  let out = s.replace(LAO_RUN, m => " " + trRun(m) + " ");
  // Tidy the spaces added around each translated piece.
  const lead = /^\s/.test(s), trail = /\s$/.test(s);
  out = out
    .replace(/[  ]{2,}/g, " ")
    .replace(/ ([,.:;!?)\]%])/g, "$1")
    .replace(/([(\[]) /g, "$1")
    .replace(/ (["“”]) /g, " $1");
  out = out.trim();
  return (lead ? " " : "") + out + (trail ? " " : "");
}

const TR_ATTRS = ["placeholder", "title", "aria-label", "alt"];

// Bottom tab names are single Lao words that read as plurals there.
const NAV_EN = { Room: "Rooms", Tenant: "Tenants" };
const navFix = (node, t) => {
  const p = node.parentNode;
  return p && p.closest && p.closest("nav") && NAV_EN[t.trim()] ? t.replace(t.trim(), NAV_EN[t.trim()]) : t;
};

function trNode(root) {
  if (uiLang !== "en" || !root) return;
  if (root.nodeType === 3) {
    const t = navFix(root, trText(root.nodeValue));
    if (t !== root.nodeValue) root.nodeValue = t;
    return;
  }
  if (root.nodeType !== 1 || root.closest && root.closest(".notranslate")) return;
  TR_ATTRS.forEach(a => {
    const v = root.getAttribute(a);
    if (v) {
      const t = trText(v);
      if (t !== v) root.setAttribute(a, t);
    }
  });
  if (root.tagName === "SCRIPT" || root.tagName === "STYLE") return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n;
  while ((n = w.nextNode())) {
    if (n.nodeType === 3) {
      const p = n.parentNode;
      if (p && (p.tagName === "SCRIPT" || p.tagName === "STYLE" || p.tagName === "TEXTAREA")) continue;
      if (p && p.closest && p.closest(".notranslate")) continue;
      const t = navFix(n, trText(n.nodeValue));
      if (t !== n.nodeValue) n.nodeValue = t;
    } else {
      TR_ATTRS.forEach(a => {
        const v = n.getAttribute(a);
        if (v) {
          const t = trText(v);
          if (t !== v) n.setAttribute(a, t);
        }
      });
    }
  }
}

function startTranslate() {
  if (uiLang !== "en") return;
  document.documentElement.lang = "en";
  document.title = trText(document.title);
  trNode(document.body);
  new MutationObserver(list => {
    for (const m of list) {
      if (m.type === "characterData") trNode(m.target);
      else if (m.type === "attributes") trNode(m.target.nodeType === 1 ? m.target : null);
      else m.addedNodes.forEach(trNode);
    }
  }).observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: TR_ATTRS
  });
}

// Lao <-> English. Reloads so every screen is drawn fresh in the chosen language.
function setLang(l) {
  try {
    localStorage.setItem(LANG_KEY, l);
  } catch (e) {}
  location.reload();
}

function langBtn() {
  const b = document.getElementById("langBtn");
  if (!b) return;
  b.textContent = uiLang === "en" ? "ລາວ" : "EN";
  b.title = uiLang === "en" ? "ປ່ຽນເປັນພາສາລາວ" : "Switch to English";
  b.setAttribute("aria-label", b.title);
  b.classList.add("notranslate");
}

langBtn();
startTranslate();
