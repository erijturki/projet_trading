/**
 * To be used for communication in the Exiry framework.
 * Do not send to client side
 */
class ExiryInternalError extends Error {
  public code: string;
  constructor(message: string, code: string) {
    super(`ExiryInternalError: ${message}`);
    this.code = code.toUpperCase();
    this.name = "ExiryInternalError";
    this.stack = (<any>new Error()).stack;

    // Set the prototype explicitly.
    Object.setPrototypeOf(this, ExiryInternalError.prototype);
  }
}

export default ExiryInternalError;
