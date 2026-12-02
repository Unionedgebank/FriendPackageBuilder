module.exports.friendpackagebuilder = function (parent) {
    var obj = {};
    obj.parent = parent;
    obj.exports = ['onWebUIStartupEnd'];

    obj.onWebUIStartupEnd = function () {
        try {
            if (typeof pluginHandler === 'undefined' ||
                typeof pluginHandler.registerPluginTab !== 'function') {
                return;
            }

            pluginHandler.registerPluginTab({
                tabId: 'friendpackagebuilder',
                tabTitle: 'Support Packages'
            });

            var root = document.getElementById('friendpackagebuilder');
            if (!root || root.dataset.fpbReady === '1') return;
            root.dataset.fpbReady = '1';

            root.innerHTML =
                '<div style="padding:24px;max-width:900px">' +
                  '<h2 style="margin-top:0">Donation Remote Support</h2>' +
                  '<p>Choose one file to send to the computer owner. Installation should only proceed with their agreement and normal Windows administrator approval.</p>' +
                  '<section style="border:1px solid #bbb;border-radius:8px;padding:18px;margin:16px 0">' +
                    '<h3 style="margin-top:0">PDF email attachment</h3>' +
                    '<p>Send this single PDF as your email attachment. The recipient opens it in a PDF reader that supports file attachments, saves the embedded installer files, then runs the installer and approves the normal Windows prompt.</p>' +
                    '<p><a style="display:inline-block;padding:10px 16px;border:1px solid #2673b8;border-radius:5px;text-decoration:none" href="/pluginfiles.ashx?name=friendpackagebuilder%2Fdist%2FFriendRemoteSupport-Install-Silent.pdf">Download PDF package</a></p>' +
                  '</section>' +
                  '<section style="border:1px solid #bbb;border-radius:8px;padding:18px;margin:16px 0">' +
                    '<h3 style="margin-top:0">Direct Windows installer</h3>' +
                    '<p>Use this option if you prefer to send the MSI installer directly. Windows may ask the recipient to approve installation with administrator credentials.</p>' +
                    '<p><a style="display:inline-block;padding:10px 16px;border:1px solid #2673b8;border-radius:5px;text-decoration:none" href="/pluginfiles.ashx?name=friendpackagebuilder%2Fdist%2FFriendRemoteSupport.msi">Download MSI installer</a></p>' +
                  '</section>' +
                  '<p style="font-size:0.92em">These links download the package files currently stored in this plugin’s dist folder. This page does not rebuild or customize the installer.</p>' +
                '</div>';
        } catch (e) {
            console.error('FriendPackageBuilder:', e);
        }
    };

    return obj;
};
