# Table of contents

* [Overview](README.md)
* [Authentication](authentication.md)
* [Rate Limits](rate-limits.md)
* [OpenAPI Specs](openapi-specs.md)

## Email Live Sending <a href="#email-sending" id="email-sending"></a>

* ```yaml
  type: builtin:openapi
  props:
    models: false
    downloadLink: false
    grouping: by-operation
  dependencies:
    spec:
      ref:
        kind: openapi
        spec: v1-email-sending-transactional-eu
  ```
* ```yaml
  type: builtin:openapi
  props:
    models: false
    downloadLink: false
    grouping: by-operation
  dependencies:
    spec:
      ref:
        kind: openapi
        spec: v1-email-sending-bulk-eu
  ```
* ```yaml
  type: builtin:openapi
  props:
    models: false
    downloadLink: false
    grouping: by-operation
  dependencies:
    spec:
      ref:
        kind: openapi
        spec: v1-email-sending-eu
  ```

## Email Sandbox

* ```yaml
  type: builtin:openapi
  props:
    models: false
    downloadLink: false
    grouping: by-operation
  dependencies:
    spec:
      ref:
        kind: openapi
        spec: v1-sandbox-sending-eu
  ```
* ```yaml
  type: builtin:openapi
  props:
    models: false
    downloadLink: false
    grouping: by-operation
  dependencies:
    spec:
      ref:
        kind: openapi
        spec: v1-sandbox-eu
  ```

## Email Marketing

* ```yaml
  type: builtin:openapi
  props:
    models: false
    downloadLink: false
    grouping: by-operation
  dependencies:
    spec:
      ref:
        kind: openapi
        spec: v1-contacts-eu
  ```
* ```yaml
  type: builtin:openapi
  props:
    models: false
    downloadLink: false
    grouping: by-operation
  dependencies:
    spec:
      ref:
        kind: openapi
        spec: v1-email-campaigns-eu
  ```

## Inbound

* ```yaml
  type: builtin:openapi
  props:
    models: false
    downloadLink: false
    grouping: by-operation
  dependencies:
    spec:
      ref:
        kind: openapi
        spec: v1-inbound-eu
  ```

## Templates

* ```yaml
  type: builtin:openapi
  props:
    models: false
    downloadLink: false
    grouping: by-operation
  dependencies:
    spec:
      ref:
        kind: openapi
        spec: v1-templates-eu
  ```

## Account Management

* ```yaml
  type: builtin:openapi
  props:
    models: false
    downloadLink: false
    grouping: by-operation
  dependencies:
    spec:
      ref:
        kind: openapi
        spec: v1-account-management-eu
  ```
