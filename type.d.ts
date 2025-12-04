export interface Disposable {
  /**
   * Dispose this object.
   */
  dispose(): void;
}

export interface Event<T> {
  /**
   *
   * @param listener The listener function will be called when the event happens.
   * @param thisArgs The 'this' which will be used when calling the event listener.
   * @param disposables An array to which a {{IDisposable}} will be added.
   * @return
   */
  (
    listener: (e: T) => any,
    thisArgs?: any,
    disposables?: Disposable[]
  ): Disposable;
}

export interface TextDocumentChangeEvent<T> {
  /**
   * The document that has changed.
   */
  document: T;
}
export declare class TextDocuments<
  T extends {
    uri: string;
  }
> {
  get onDidChangeContent(): Event<TextDocumentChangeEvent<T>>;
}

export interface TextDocument {
  uri: string;
}
