import { TextDocument, TextDocuments } from "./type";

var documents: TextDocuments<TextDocument>;

documents!.onDidChangeContent()