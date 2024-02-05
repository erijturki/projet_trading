## Deployment

1. Create a deploy key with "read registry" permission in the repo for the “source” image
2. Pull this image in the pipeline of your target repo (docker login/docker pull/docker logout) using the deploy key created above
3. Now you have this image available locally in your build environment and can access it.

The code in the target repo’s pipeline looks basically like this:

```yml
script:
  - docker login -u "$BASE_IMAGE_TOKEN_USER" -p "$BASE_IMAGE_TOKEN_PASSWORD" "$CI_REGISTRY"
  - docker pull "$CI_REGISTRY/my_source_repo:my_source_image_tag"
  - docker logout
```

BASE_IMAGE_TOKEN_USER and BASE_IMAGE_TOKEN_PASSWORD contain the deploy key created in the source repo stored in CI/CD variables.
