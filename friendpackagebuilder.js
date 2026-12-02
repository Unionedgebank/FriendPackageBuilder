/*
 * Donation Remote Support - MeshCentral Package Builder
 * This plugin exposes download links for package files supplied by the server owner.
 * It does not install software, execute endpoint commands, or bypass UAC.
 */
module.exports.friendpackagebuilder = function (parent) {
    var obj = {};
    obj.parent = parent;
    obj.exports = ['onDeviceRefreshEnd'];

    obj.onDeviceRefreshEnd = function () {
        try {
            if (typeof pluginHandler !== 'undefined' &&
                typeof pluginHandler.registerPluginTab === 'function') {
                pluginHandler.registerPluginTab({
                    tabId: 'friendpackagebuilder',
                    tabTitle: 'Package Builder'
                });
            }

            var root = document.getElementById('friendpackagebuilder');
            if (!root || root.getAttribute('data-fpb-ready') === '1') return;
            root.setAttribute('data-fpb-ready', '1');

            root.innerHTML =
                '<div style="padding:18px;max-width:850px">' +
                '<h2>Donation Remote Support - Package Builder</h2>' +
                '<p>Download the prepared support package. Only share it with people who have agreed to install and use the remote-support agent.</p>' +
                '<p><a href="/pluginfiles.ashx?name=friendpackagebuilder%2Fdist%2FFriendRemoteSupport.msi" download="FriendRemoteSupport.msi">Download MSI installer</a></p>' +
                '<p><a href="/pluginfiles.ashx?name=friendpackagebuilder%2Fdist%2FFriendRemoteSupport-Install-Silent.pdf" download="FriendRemoteSupport-Install-Silent.pdf">Download PDF package</a></p>' +
                '<p><a href="/pluginfiles.ashx?name=friendpackagebuilder%2Fdist%2FFriendRemoteSupport-Silent-Install.cmd" download="FriendRemoteSupport-Silent-Install.cmd">Download quiet-install helper</a></p>' +
                '<p style="margin-top:18px;color:#777">Package files must be placed in this plugin folder under <code>dist</code>.</p>' +
                '<p><b>Installation note:</b> quiet mode suppresses the Windows Installer wizard only. It does not bypass UAC or administrator approval.</p>' +
                '</div>';
        } catch (e) {
            // Do not disrupt the MeshCentral UI if this optional tab cannot render.
        }
    };

    return obj;
};
