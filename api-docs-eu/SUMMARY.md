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
        spec: email-sending-transactional-eu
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
        spec: email-sending-bulk-eu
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
        spec: email-sending-eu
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
        spec: sandbox-sending-eu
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
        spec: sandbox-eu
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
        spec: contacts-eu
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
        spec: email-campaigns-eu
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
        spec: inbound-eu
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
        spec: templates-eu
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
        spec: account-management-eu
  ```
