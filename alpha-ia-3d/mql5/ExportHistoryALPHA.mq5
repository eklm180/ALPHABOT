//+------------------------------------------------------------------+
//| ExportHistoryALPHA.mq5                                           |
//| Exporte l'historique réel du compte MetaTrader 5 en CSV,         |
//| pour alimenter la page « Performances » du site ALPHA IA.        |
//|                                                                  |
//| Installation : copiez ce fichier dans MQL5/Scripts, compilez-le  |
//| dans MetaEditor (F7), puis glissez le script sur un graphique.   |
//| Le fichier est créé dans : MQL5/Files/alpha_history.csv          |
//| (Fichier > Ouvrir le dossier des données > MQL5 > Files)         |
//+------------------------------------------------------------------+
#property copyright "ALPHA IA"
#property version   "1.00"
#property script_show_inputs

input datetime InpFrom = D'2015.01.01 00:00';   // Exporter depuis cette date
input string   InpFile = "alpha_history.csv";   // Nom du fichier créé

void OnStart()
  {
   if(!HistorySelect(InpFrom, TimeCurrent()))
     {
      Print("ALPHA IA : impossible de charger l'historique.");
      return;
     }

   int h = FileOpen(InpFile, FILE_WRITE | FILE_CSV | FILE_ANSI, ';');
   if(h == INVALID_HANDLE)
     {
      Print("ALPHA IA : impossible de créer le fichier, erreur ", GetLastError());
      return;
     }

   string currency = AccountInfoString(ACCOUNT_CURRENCY);
   FileWrite(h, "time", "ticket", "position", "kind", "direction", "symbol", "volume",
             "price", "profit", "commission", "swap", "magic", "currency");

   int total = HistoryDealsTotal();
   int written = 0;
   for(int i = 0; i < total; i++)
     {
      ulong ticket = HistoryDealGetTicket(i);
      if(ticket == 0)
         continue;

      long type  = HistoryDealGetInteger(ticket, DEAL_TYPE);
      long entry = HistoryDealGetInteger(ticket, DEAL_ENTRY);
      string kind = "";
      string direction = "";

      if(type == DEAL_TYPE_BALANCE)
         kind = "balance";
      else if(type == DEAL_TYPE_BUY || type == DEAL_TYPE_SELL)
        {
         direction = (type == DEAL_TYPE_BUY) ? "buy" : "sell";
         if(entry == DEAL_ENTRY_IN)
            kind = "in";
         else if(entry == DEAL_ENTRY_OUT || entry == DEAL_ENTRY_OUT_BY || entry == DEAL_ENTRY_INOUT)
            kind = "out";
        }
      if(kind == "")
         continue;

      string symbol = HistoryDealGetString(ticket, DEAL_SYMBOL);
      int digits = (symbol != "") ? (int)SymbolInfoInteger(symbol, SYMBOL_DIGITS) : 2;
      if(digits <= 0) digits = 2;

      FileWrite(h,
                TimeToString((datetime)HistoryDealGetInteger(ticket, DEAL_TIME), TIME_DATE | TIME_SECONDS),
                (string)ticket,
                (string)HistoryDealGetInteger(ticket, DEAL_POSITION_ID),
                kind,
                direction,
                symbol,
                DoubleToString(HistoryDealGetDouble(ticket, DEAL_VOLUME), 2),
                DoubleToString(HistoryDealGetDouble(ticket, DEAL_PRICE), digits),
                DoubleToString(HistoryDealGetDouble(ticket, DEAL_PROFIT), 2),
                DoubleToString(HistoryDealGetDouble(ticket, DEAL_COMMISSION), 2),
                DoubleToString(HistoryDealGetDouble(ticket, DEAL_SWAP), 2),
                (string)HistoryDealGetInteger(ticket, DEAL_MAGIC),
                currency);
      written++;
     }

   FileClose(h);
   PrintFormat("ALPHA IA : %d opérations exportées dans MQL5/Files/%s", written, InpFile);
  }
//+------------------------------------------------------------------+
