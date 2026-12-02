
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
                tabTitle: 'Package Builder'
            });

            var root = document.getElementById('friendpackagebuilder');
            if (!root || root.dataset.fpbReady === '1') return;

            root.dataset.fpbReady = '1';

            root.innerHTML =
                '<div style="padding:20px;max-width:850px">' +
                '<h2>Donation Remote Support - Package Builder</h2>' +
                '<p>Prepared authorised support packages</p>' +
                '<p><a href="/pluginfiles.ashx?name=friendpackagebuilder%2Fdist%2FFriendRemoteSupport.msi">Download MSI</a></p>' +
                '<p><a href="/pluginfiles.ashx?name=friendpackagebuilder%2Fdist%2FFriendRemoteSupport-Install-Silent.pdf">Download PDF package</a></p>' +
                '<p><a href="/pluginfiles.ashx?name=friendpackagebuilder%2Fdist%2FFriendRemoteSupport-Silent-Install.cmd">Download install helper</a></p>' +
                '<p>Quiet installation does not bypass UAC or administrator authorization.</p>' +
                '</div>';
        } catch (e) {
            console.error('FriendPackageBuilder:', e);
        }
    };

    return obj;
};
