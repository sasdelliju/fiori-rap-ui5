sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent"
], function (Controller, UIComponent) {
    "use strict";

    return Controller.extend("airline.project1.controller.Detail", {

        onInit: function () {
            const oRouter = UIComponent.getRouterFor(this);
            oRouter.getRoute("detail").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            const sPath = decodeURIComponent(
                oEvent.getParameter("arguments").path
            );

            this.getView().bindElement({
                path: sPath
            });
        },

        onEdit: function () {
            const oContext = this.getView().getBindingContext();

            if (!oContext) {
                sap.m.MessageToast.show("Selecione uma linha");
                return;
            }

            const oDialog = this.byId("dlgEdit");

            oDialog.setBindingContext(oContext);

            oDialog.open();
        },

        onSave: function () {
            const oModel = this.getView().getModel();

            oModel.submitBatch("auto").then(() => {
                sap.m.MessageToast.show("Registro salvo com sucesso");
                this.byId("dlgEdit").close();
            }).catch((oError) => {
                sap.m.MessageBox.error("Erro ao salvar");
                console.error(oError);
            });
        },


        onNavBack: function () {
            const oRouter = UIComponent.getRouterFor(this);
            oRouter.navTo("main", {}, true);
        },

        onCancel: function () {
            const oModel = this.getView().getModel();
            oModel.resetChanges();
            this.byId("dlgEdit").close();
        }        
    });
});
