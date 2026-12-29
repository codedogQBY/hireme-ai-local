const TLS_VERIFY_CODES = new Set([
  "CERT_HAS_EXPIRED",
  "CERT_NOT_YET_VALID",
  "DEPTH_ZERO_SELF_SIGNED_CERT",
  "SELF_SIGNED_CERT_IN_CHAIN",
  "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
  "UNABLE_TO_GET_ISSUER_CERT",
  "UNABLE_TO_GET_ISSUER_CERT_LOCALLY",
  "CERT_SIGNATURE_FAILURE",
  "CERT_UNTRUSTED",
  "CERT_REVOKED",
  "CERT_REJECTED",
  "INVALID_CA",
  "HOSTNAME_MISMATCH",
  "CERT_CHAIN_TOO_LONG",
  "PATH_LENGTH_EXCEEDED",
  "INVALID_PURPOSE",
  "ERROR_IN_CERT_NOT_BEFORE_FIELD",
  "ERROR_IN_CERT_NOT_AFTER_FIELD",
  "UNABLE_TO_DECODE_ISSUER_PUBLIC_KEY",
]);
export function tlsRejectCode(_0x3f4faa) {
  let _0xe9e36f = _0x3f4faa;
  for (
    let _0x260705 = 0;
    _0x260705 < 4 && _0xe9e36f && typeof _0xe9e36f === "object";
    _0x260705++
  ) {
    const _0x49afe1 = typeof _0xe9e36f.code === "string" ? _0xe9e36f.code : "";
    if (
      _0x49afe1 &&
      (TLS_VERIFY_CODES.has(_0x49afe1) || /^ERR_TLS_CERT_/.test(_0x49afe1))
    ) {
      return _0x49afe1;
    }
    _0xe9e36f = _0xe9e36f.cause;
  }
  return "";
}
