export interface IHandler<TBody> {
  documentType: string;
  render: (body: TBody) => JSX.Element;
}
