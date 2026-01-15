sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("airline.project1.controller.View1", {
        onInit() {
        },

        /*onSave: function () {
            const oModel = this.getView().getModel();

            const oContext = oModel.bindList("/ZC_ACONNECTION_FA").create({
                CarrierID: "FA",
                ConnectionID: "0300"
            });

            oContext.created().then(function () {
                sap.m.MessageToast.show("Registro salvo com sucesso");
            }).catch(function (oError) {
                console.error(oError);
                sap.m.MessageBox.error("Erro ao salvar");
            });
        },*/

        onRefresh: function () {
            const oTable = this.byId("tblConnections");
            const oBinding = oTable.getBinding("rows");

            if (oBinding) {
                oBinding.refresh();
                MessageToast.show("Tabela atualizada");
            }
        },

        onSelect: function (oEvent) {
            const oTable = oEvent.getSource();
            const iIndex = oTable.getSelectedIndex();

            if (iIndex >= 0) {
                /*const oContext = oTable.getContextByIndex(iIndex);
                const oData = oContext.getObject();
                console.log(oData);
                MessageToast.show(oData.CarrierID);*/
                
                this._oSelectedContext = oTable.getContextByIndex(iIndex);

                const oContext = oTable.getContextByIndex(iIndex);
                const sPath = oContext.getPath(); 

                const oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                oRouter.navTo("detail", {
                    path: encodeURIComponent(sPath)
                });
            }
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

        onEdit: function () {
            if (!this._oSelectedContext) {
                sap.m.MessageToast.show("Selecione uma linha");
                return;
            }

            const oDialog = this.byId("dlgEdit");

            oDialog.setBindingContext(this._oSelectedContext);

            oDialog.open();
        },

        onCancel: function () {
            const oModel = this.getView().getModel();
            oModel.resetChanges();
            this.byId("dlgEdit").close();
        }
    });
});