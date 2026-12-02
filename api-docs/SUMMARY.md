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
        spec: v2-email-sending-transactional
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
        spec: v2-email-sending-bulk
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
        spec: v2-email-sending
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
        spec: v2-sandbox-sending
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
        spec: v2-sandbox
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
        spec: v2-contacts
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
        spec: v2-email-campaigns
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
        spec: v2-inbound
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
        spec: v2-templates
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
        spec: v2-account-management
  ```
