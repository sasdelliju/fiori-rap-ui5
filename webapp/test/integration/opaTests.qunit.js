/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["airline/project1/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
